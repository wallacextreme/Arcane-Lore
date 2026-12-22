/**
 * Arcane Lore — Hero 3D Artifact Scene (Three.js, Lazy-Loaded, Zero React)
 * Faceted obsidian D20 icosahedron with gilded rune edges, twin astrolabe rings,
 * and floating ember motes. Automatically pauses offscreen/hidden and honors
 * prefers-reduced-motion. Falls back silently to null if WebGL is unavailable.
 */
import * as THREE from 'three';

export interface ArcaneSceneHandle {
  dispose: () => void;
}

export function initArcaneHeroScene(container: HTMLElement): ArcaneSceneHandle | null {
  if (typeof window === 'undefined' || !container) return null;

  const prefersReducedMotion =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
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
  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
  camera.position.set(0, 0.15, 5.4);

  // Lighting: obsidian rim + arcane gold key + astral violet fill
  const ambient = new THREE.AmbientLight(0xdbeafe, 0.45);
  scene.add(ambient);

  const goldKey = new THREE.PointLight(0xfbbf24, 38, 16);
  goldKey.position.set(3.4, 2.8, 3.6);
  scene.add(goldKey);

  const violetFill = new THREE.PointLight(0xa855f7, 28, 16);
  violetFill.position.set(-3.2, -2.0, 2.8);
  scene.add(violetFill);

  const artifactGroup = new THREE.Group();
  scene.add(artifactGroup);

  // Core D20 Icosahedron
  const dieGeo = new THREE.IcosahedronGeometry(1.32, 0);
  const dieMat = new THREE.MeshStandardMaterial({
    color: 0x101322,
    metalness: 0.72,
    roughness: 0.24,
    flatShading: true,
    emissive: 0x1e1338,
    emissiveIntensity: 0.35,
  });
  const dieMesh = new THREE.Mesh(dieGeo, dieMat);
  artifactGroup.add(dieMesh);

  // Gilded Rune Wireframe Edges
  const edgeGeo = new THREE.EdgesGeometry(dieGeo);
  const edgeMat = new THREE.LineBasicMaterial({
    color: 0xfbbf24,
    transparent: true,
    opacity: 0.9,
  });
  const edgeLines = new THREE.LineSegments(edgeGeo, edgeMat);
  edgeLines.scale.setScalar(1.008);
  dieMesh.add(edgeLines);

  // Twin Astrolabe Rings
  const outerRingGeo = new THREE.TorusGeometry(1.92, 0.022, 12, 72);
  const outerRingMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    metalness: 0.85,
    roughness: 0.2,
    emissive: 0xd97706,
    emissiveIntensity: 0.3,
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = Math.PI * 0.36;
  outerRing.rotation.y = Math.PI * 0.14;
  artifactGroup.add(outerRing);

  const innerRingGeo = new THREE.TorusGeometry(1.66, 0.014, 10, 64);
  const innerRingMat = new THREE.MeshStandardMaterial({
    color: 0xc084fc,
    metalness: 0.65,
    roughness: 0.28,
    emissive: 0x9333ea,
    emissiveIntensity: 0.45,
  });
  const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
  innerRing.rotation.x = -Math.PI * 0.3;
  innerRing.rotation.z = Math.PI * 0.22;
  artifactGroup.add(innerRing);

  // Subtle Floating Ember Particles
  const particleCount = 60;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const theta = Math.random() * Math.PI * 2;
    const radius = 2.0 + Math.random() * 1.4;
    positions[i * 3] = Math.cos(theta) * radius;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 3.0;
    positions[i * 3 + 2] = Math.sin(theta) * radius * 0.7;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMat = new THREE.PointsMaterial({
    color: 0xfcd34d,
    size: 0.048,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeo, particleMat);
  scene.add(particles);

  let disposed = false;
  let inViewport = true;
  let rafId = 0;
  let pointerX = 0;
  let pointerY = 0;
  const clock = new THREE.Clock();

  const onPointerMove = (e: PointerEvent) => {
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  const renderFrame = () => {
    if (disposed) return;
    renderer.render(scene, camera);
  };

  const animate = () => {
    if (disposed || prefersReducedMotion || !inViewport || document.hidden) {
      rafId = 0;
      return;
    }
    const elapsed = clock.getElapsedTime();
    dieMesh.rotation.y = elapsed * 0.42 + pointerX * 0.35;
    dieMesh.rotation.x = Math.sin(elapsed * 0.35) * 0.28 + pointerY * 0.25;
    artifactGroup.position.y = Math.sin(elapsed * 0.9) * 0.1;
    outerRing.rotation.z = elapsed * 0.22;
    innerRing.rotation.y = -elapsed * 0.31;
    particles.rotation.y = elapsed * 0.06;

    renderFrame();
    rafId = window.requestAnimationFrame(animate);
  };

  const startLoop = () => {
    if (prefersReducedMotion) {
      dieMesh.rotation.set(0.38, 0.52, 0.12);
      renderFrame();
      return;
    }
    if (!rafId && inViewport && !document.hidden && !disposed) {
      rafId = window.requestAnimationFrame(animate);
    }
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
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
          if (prefersReducedMotion) renderFrame();
        })
      : null;
  resizeObserver?.observe(container);

  const intersectionObserver =
    typeof IntersectionObserver !== 'undefined'
      ? new IntersectionObserver(
          (entries) => {
            inViewport = entries.some((entry) => entry.isIntersecting);
            if (inViewport) startLoop();
            else stopLoop();
          },
          { threshold: 0.05 }
        )
      : null;
  intersectionObserver?.observe(container);

  const onVisibilityChange = () => {
    if (document.hidden) stopLoop();
    else startLoop();
  };
  document.addEventListener('visibilitychange', onVisibilityChange);

  startLoop();

  return {
    dispose: () => {
      disposed = true;
      stopLoop();
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      dieGeo.dispose();
      dieMat.dispose();
      edgeGeo.dispose();
      edgeMat.dispose();
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
