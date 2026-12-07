import { describe, expect, it } from "vitest";

import { isLocalRequest } from "../../../build-plugins/vite-plugin-openai-key-dev";

describe("development OpenAI key endpoint access", () => {
  it("rejects a spoofed localhost Host header from a network peer", () => {
    expect(isLocalRequest("localhost:5173", "192.168.1.20")).toBe(false);
  });

  it("accepts local peers using IPv4, mapped IPv4 and IPv6 loopback", () => {
    expect(isLocalRequest("localhost:5173", "127.0.0.1")).toBe(true);
    expect(isLocalRequest("127.0.0.1:5173", "::ffff:127.0.0.1")).toBe(true);
    expect(isLocalRequest("[::1]:5173", "::1")).toBe(true);
  });

  it("rejects non-local Host values even when the peer is local", () => {
    expect(isLocalRequest("localhost.example", "127.0.0.1")).toBe(false);
    expect(isLocalRequest("localhost@attacker.example", "127.0.0.1")).toBe(
      false,
    );
  });
});
