import { afterEach, describe, expect, it, vi } from "vitest";

import { randomId } from "../../../src/utils/randomId";

const UUID_V4 =
  /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;

describe("randomId", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("builds a UUID v4 outside a secure context (no randomUUID)", () => {
    const cryptoApi = globalThis.crypto;
    vi.stubGlobal("crypto", {
      getRandomValues: cryptoApi.getRandomValues.bind(cryptoApi),
    });
    const ids = new Set(Array.from({ length: 50 }, () => randomId()));
    expect(ids.size).toBe(50);
    for (const id of ids) expect(id).toMatch(UUID_V4);
  });
});
