/**
 * Local-First cryptographic helpers using Web Crypto API (SHA-256).
 * Preserves backward compatibility with legacy plaintext accounts saved in localStorage
 * and signals seamless upgrade when a legacy password verifies successfully.
 */

const SHA256_PREFIX = 'sha256:';

function toHex(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let hex = '';
  for (let i = 0; i < bytes.length; i += 1) {
    hex += bytes[i].toString(16).padStart(2, '0');
  }
  return hex;
}

/**
 * Deterministic fallback hash solely for non-secure contexts where SubtleCrypto is absent.
 */
function fallbackDigest(input: string): string {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export async function hashPassword(plain: string): Promise<string> {
  const normalized = String(plain);
  const salted = `arcane-lore-v2::${normalized}`;
  if (typeof globalThis.crypto !== 'undefined' && globalThis.crypto.subtle) {
    const encoded = new TextEncoder().encode(salted);
    const digest = await globalThis.crypto.subtle.digest('SHA-256', encoded);
    return `${SHA256_PREFIX}${toHex(digest)}`;
  }
  return `fnv:${fallbackDigest(salted)}`;
}

export interface PasswordVerificationResult {
  valid: boolean;
  needsUpgrade: boolean;
}

export async function verifyPassword(
  plain: string,
  storedHash: string
): Promise<PasswordVerificationResult> {
  if (!storedHash || typeof plain !== 'string') {
    return { valid: false, needsUpgrade: false };
  }

  if (storedHash.startsWith(SHA256_PREFIX) || storedHash.startsWith('fnv:')) {
    const computed = await hashPassword(plain);
    return { valid: computed === storedHash, needsUpgrade: false };
  }

  // Legacy plaintext compatibility: allow login once and ask caller to upgrade stored hash
  const valid = storedHash === plain;
  return { valid, needsUpgrade: valid };
}
