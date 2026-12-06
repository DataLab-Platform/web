import { afterEach, describe, expect, it, vi } from "vitest";

import { sha256Hex } from "../../../src/utils/sha256";

// FIPS 180-4 / NIST test vectors
const VECTORS: Array<[string, string]> = [
  ["", "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855"],
  ["abc", "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad"],
  [
    "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq",
    "248d6a61d20638b8e5c026930c3e6039a33ce45964ff2167f6ecedd419db06c1",
  ],
];

function encode(text: string): Uint8Array {
  return new TextEncoder().encode(text);
}

describe("sha256Hex", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(VECTORS)("hashes %j with Web Crypto", async (text, digest) => {
    expect(await sha256Hex(encode(text))).toBe(digest);
  });

  it.each(VECTORS)(
    "hashes %j outside a secure context (no crypto.subtle)",
    async (text, digest) => {
      vi.stubGlobal("crypto", {});
      expect(await sha256Hex(encode(text))).toBe(digest);
    },
  );

  it("hashes only the viewed bytes of a subarray", async () => {
    const view = encode("xxabcxx").subarray(2, 5);
    const expected = VECTORS[1][1];
    expect(await sha256Hex(view)).toBe(expected);
    vi.stubGlobal("crypto", {});
    expect(await sha256Hex(view)).toBe(expected);
  });
});
