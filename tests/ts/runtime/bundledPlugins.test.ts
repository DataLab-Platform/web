import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

import { describe, expect, it, vi } from "vitest";

import {
  BUNDLED_PLUGIN_WHEELS,
  fetchBundledPluginWheel,
} from "../../../src/runtime/bundledPlugins";

describe.each(BUNDLED_PLUGIN_WHEELS)("bundled $distribution wheel", (wheel) => {
  const wheelPath = resolve(
    process.cwd(),
    "src/runtime/builtin_wheels",
    wheel.filename,
  );

  it("matches its committed version, size, and SHA-256 manifest", async () => {
    const bytes = await readFile(wheelPath);

    expect(wheel.filename).toBe(
      `${wheel.distribution.replace(/-/g, "_")}-${wheel.version}-py3-none-any.whl`,
    );
    expect(bytes.byteLength).toBe(wheel.sizeBytes);
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(wheel.sha256);
  });

  it("loads only the bundled URL and verifies its SHA-256", async () => {
    const bytes = await readFile(wheelPath);
    const fetcher = vi.fn(async () => new Response(bytes, { status: 200 }));

    const loaded = await fetchBundledPluginWheel(wheel, fetcher);
    // Byte comparison: element-wise equality is slow for megabyte wheels
    expect(Buffer.compare(Buffer.from(loaded), bytes)).toBe(0);
    expect(fetcher).toHaveBeenCalledWith(wheel.url);

    const corrupted = new Uint8Array(bytes);
    corrupted[0] ^= 0xff;
    fetcher.mockImplementationOnce(
      async () => new Response(corrupted, { status: 200 }),
    );

    await expect(fetchBundledPluginWheel(wheel, fetcher)).rejects.toThrow(
      "SHA-256 mismatch",
    );
  });

  it("verifies its SHA-256 outside a secure context (no crypto.subtle)", async () => {
    const bytes = await readFile(wheelPath);
    const fetcher = vi.fn(async () => new Response(bytes, { status: 200 }));
    // Plain HTTP on a LAN address: Web Crypto exposes getRandomValues only
    vi.stubGlobal("crypto", {
      getRandomValues: globalThis.crypto.getRandomValues.bind(
        globalThis.crypto,
      ),
    });
    try {
      const loaded = await fetchBundledPluginWheel(wheel, fetcher);
      expect(loaded.byteLength).toBe(wheel.sizeBytes);
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
