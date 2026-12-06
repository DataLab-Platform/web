/**
 * SHA-256 digests that also work outside secure contexts.
 *
 * ``crypto.subtle`` only exists in secure contexts (HTTPS, ``localhost``):
 * over plain HTTP on another address, e.g. a build opened from a phone on the
 * local network, it is ``undefined``. These digests identify or check the
 * integrity of contents (bundled wheels, trusted plugins, capsule
 * attachments), so a JavaScript implementation, giving the same digests, is
 * used there.
 */

import { sha256 } from "@noble/hashes/sha2.js";
import { bytesToHex } from "@noble/hashes/utils.js";

function getSubtle(): SubtleCrypto | undefined {
  return globalThis.crypto?.subtle;
}

/** Lowercase hexadecimal SHA-256 of *bytes*. */
export async function sha256Hex(bytes: Uint8Array): Promise<string> {
  const subtle = getSubtle();
  if (!subtle) return bytesToHex(sha256(bytes));
  const buffer = bytes.buffer.slice(
    bytes.byteOffset,
    bytes.byteOffset + bytes.byteLength,
  ) as ArrayBuffer;
  return bytesToHex(new Uint8Array(await subtle.digest("SHA-256", buffer)));
}
