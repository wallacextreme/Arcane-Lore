/**
 * Arcane Lore — Polyhedral 3D Dice Renderer (Three.js, Lazy-Loaded, Zero React)
 * Renders authentic D&D 5e polyhedral geometries (d4, d6, d8, d10, d12, d20, d100)
 * with damped spin physics and reactive gold/crimson lighting for Nat 20 / Nat 1.
 */
import * as THREE from 'three';

export interface Dice3DRollOptions {
  sides: number;
  isCrit?: boolean;
  isFumble?: boolean;
}

export interface Dice3DRendererHandle {
  rollDie: (opts: Dice3DRollOptions) => void;
  dispose: () => void;
}

function createD10Geometry(radius = 1.18, height = 1.25): THREE.BufferGeometry {
  const sides = 5;
  const vertices: number[] = [];
  const indices: number[] = [];

  // Top & bottom apexes
  vertices.push(0, height, 0); // index 0
  vertices.push(0, -height, 0); // index 1

  const ringOffset = 0.16;
  // Upper staggered ring (indices 2..6)
  for (let i = 0; i < sides; i += 1) {
    const a = (i / sides) * Math.PI * 2;
    vertices.push(Math.cos(a) * radius, ringOffset, Math.sin(a) * radius);
  }
  // Lower staggered ring (indices 7..11)
  for (let i = 0; i < sides; i += 1) {
    const a = ((i + 0.5) / sides) * Math.PI * 2;
    vertices.push(Math.cos(a) * radius, -ringOffset, Math.sin(a) * radius);
  }

  for (let i = 0; i < sides; i += 1) {
    const next = (i + 1) % sides;
    const u0 = 2 + i;
    const u1 = 2 + next;
    const l0 = 7 + i;
    const l1 = 7 + next;

    // Upper kite approximation (2 triangles sharing diagonal)
    indices.push(0, u1, u0);
    indices.push(u0, u1, l0);
    // Lower kite approximation
    indices.push(1, l0, l1);
    indices.push(l0, u1, l1);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function buildGeometryForSides(sides: number): THREE.BufferGeometry {
  switch (sides) {
    case 4:
      return new THREE.TetrahedronGeometry(1.18, 0);
    case 6:
      return new THREE.BoxGeometry(1.32, 1.32, 1.32);
    case 8:
      return new THREE.OctahedronGeometry(1.2, 0);
    case 10:
      return createD10Geometry(1.12, 1.18);
    case 12:
      return new THREE.DodecahedronGeometry(1.15, 0);
    case 20:
    case 100:
    default:
      return new THREE.IcosahedronGeometry(1.24, 0);
  }
}

export function createDice3DRenderer(container: HTMLElement): Dice3DRendererHandle | null {
  if (typeof window === 'undefined' || !container) return null;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'default',
    });
  } catch {
    return null;
  }

  const width = Math.max(container.clientWidth, 160);
  const height = Math.max(container.clientHeight, 160);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.display = 'block';
  container.innerHTML = '';
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
  camera.position.set(0, 0, 4.9);

  const ambient = new THREE.AmbientLight(0xe2e8f0, 0.55);
  scene.add(ambient);

  const accentLight = new THREE.PointLight(0xa855f7, 36, 15);
  accentLight.position.set(2.8, 2.2, 3.2);
  scene.add(accentLight);

  const rimLight = new THREE.PointLight(0xfbbf24, 24, 15);
  rimLight.position.set(-2.6, -1.8, 2.8);
  scene.add(rimLight);

  let currentSides = 20;
  let dieGeo = buildGeometryForSides(currentSides);
  const dieMat = new THREE.MeshStandardMaterial({
    color: 0x101322,
    metalness: 0.72,
    roughness: 0.28,
    flatShading: true,
    transparent: true,
    opacity: 0.48,
    emissive: 0x1e1338,
    emissiveIntensity: 0.35,
  });

  let edgeGeo = new THREE.EdgesGeometry(dieGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.65,
  });

  const dieMesh = new THREE.Mesh(dieGeo, dieMat);
  let edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  edgeLines.scale.setScalar(1.01);
  dieMesh.add(edgeLines);
  dieMesh.rotation.set(0.35, 0.6, 0.15);
  scene.add(dieMesh);

  let disposed = false;
  let rafId = 0;
  let spinStart = 0;
  const spinDuration = 650;
  let startRot = { x: 0.35, y: 0.6, z: 0.15 };
  let targetRot = { x: 0.35, y: 0.6, z: 0.15 };

  const renderOnce = () => {
    if (!disposed) renderer.render(scene, camera);
  };

  const animateSpin = (now: number) => {
    if (disposed) return;
    const t = Math.min(1, (now - spinStart) / spinDuration);
    const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out

    dieMesh.rotation.x = startRot.x + (targetRot.x - startRot.x) * eased;
    dieMesh.rotation.y = startRot.y + (targetRot.y - startRot.y) * eased;
    dieMesh.rotation.z = startRot.z + (targetRot.z - startRot.z) * eased;

    const scalePop = 1 + Math.sin(t * Math.PI) * 0.14;
    dieMesh.scale.setScalar(scalePop);

    renderOnce();

    if (t < 1) {
      rafId = window.requestAnimationFrame(animateSpin);
    } else {
      rafId = 0;
      dieMesh.scale.setScalar(1);
      renderOnce();
    }
  };

  const resizeObserver =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          if (disposed) return;
          const nextW = Math.max(container.clientWidth, 160);
          const nextH = Math.max(container.clientHeight, 160);
          camera.aspect = nextW / nextH;
          camera.updateProjectionMatrix();
          renderer.setSize(nextW, nextH);
          renderOnce();
        })
      : null;
  resizeObserver?.observe(container);

  renderOnce();

  return {
    rollDie: ({ sides, isCrit = false, isFumble = false }: Dice3DRollOptions) => {
      if (disposed) return;

      if (sides !== currentSides) {
        currentSides = sides;
        dieMesh.remove(edgeLines);
        dieGeo.dispose();
        edgeGeo.dispose();
        dieGeo = buildGeometryForSides(sides);
        edgeGeo = new THREE.EdgesGeometry(dieGeo);
        dieMesh.geometry = dieGeo;
        edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
        edgeLines.scale.setScalar(1.01);
        dieMesh.add(edgeLines);
      }

      if (isCrit) {
        edgeMat.color.setHex(0xfbbf24);
        accentLight.color.setHex(0xfbbf24);
        dieMat.emissive.setHex(0x78350f);
        dieMat.opacity = 0.62;
      } else if (isFumble) {
        edgeMat.color.setHex(0xef4444);
        accentLight.color.setHex(0xef4444);
        dieMat.emissive.setHex(0x7f1d1d);
        dieMat.opacity = 0.62;
      } else {
        edgeMat.color.setHex(0xc084fc);
        accentLight.color.setHex(0xa855f7);
        dieMat.emissive.setHex(0x1e1338);
        dieMat.opacity = 0.48;
      }

      if (prefersReducedMotion) {
        dieMesh.rotation.set(0.45, 0.72, 0.18);
        renderOnce();
        return;
      }

      if (rafId) window.cancelAnimationFrame(rafId);
      startRot = {
        x: dieMesh.rotation.x,
        y: dieMesh.rotation.y,
        z: dieMesh.rotation.z,
      };
      targetRot = {
        x: startRot.x + Math.PI * (2 + Math.random() * 2),
        y: startRot.y + Math.PI * (2.5 + Math.random() * 2),
        z: startRot.z + Math.PI * (1 + Math.random()),
      };
      spinStart = performance.now();
      rafId = window.requestAnimationFrame(animateSpin);
    },
    dispose: () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      dieGeo.dispose();
      dieMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
