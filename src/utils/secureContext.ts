/** Whether the page runs outside a secure context. */
export function isInsecureContext(): boolean {
  return globalThis.isSecureContext === false;
}
