import type { Plugin } from "vite";

/**
 * Vite plugin (dev-server only): expose the developer's
 * ``OPENAI_API_KEY`` shell variable through a tiny local endpoint so
 * the AI Assistant settings dialog can pre-fill the field.
 *
 * The route is ``GET /__dev__/openai-key`` and returns
 * ``{ apiKey: string }`` — empty string when the variable is unset.
 *
 * Security:
 *
 * - Only registered by ``configureServer`` → never exists in
 *   ``vite build`` output, so the key is **never** baked into the
 *   shipped bundle.
 * - The dev server binds to localhost by default; the key never
 *   leaves the developer's machine.
 * - If the developer publishes the dev server (``vite --host``), any
 *   user reaching the endpoint can read the key. The plugin therefore
 *   refuses requests unless both the hostname and the TCP peer are local.
 */
export function openAiKeyDevEndpoint(): Plugin {
  return {
    name: "datalab-web:openai-key-dev-endpoint",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__dev__/openai-key", (req, res, next) => {
        if (req.method !== "GET") {
          next();
          return;
        }
        if (!isLocalRequest(req.headers.host, req.socket.remoteAddress)) {
          res.statusCode = 403;
          res.end("forbidden");
          return;
        }
        res.setHeader("Content-Type", "application/json");
        res.setHeader("Cache-Control", "no-store");
        res.end(JSON.stringify({ apiKey: process.env.OPENAI_API_KEY ?? "" }));
      });
    },
  };
}

export function isLocalRequest(
  hostHeader: string | undefined,
  remoteAddress: string | undefined,
): boolean {
  if (!hostHeader || !isLoopbackAddress(remoteAddress)) return false;

  let hostname: string;
  try {
    hostname = new URL(`http://${hostHeader}`).hostname
      .replace(/^\[|\]$/g, "")
      .toLowerCase();
  } catch {
    return false;
  }
  return (
    hostname === "localhost" || hostname === "127.0.0.1" || hostname === "::1"
  );
}

function isLoopbackAddress(address: string | undefined): boolean {
  const normalized = address?.toLowerCase().replace(/^::ffff:/, "");
  if (normalized === "::1") return true;
  if (!normalized) return false;

  const octets = normalized.split(".");
  return (
    octets.length === 4 &&
    octets.every((octet) => /^\d{1,3}$/.test(octet) && Number(octet) <= 255) &&
    Number(octets[0]) === 127
  );
}
