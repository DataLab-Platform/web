/* Layout mode — compact layout for phones and tablets.
 *
 * The active layout is applied as a `data-layout="compact"|"desktop"`
 * attribute on `<html>`, which CSS in `styles.css` consumes: compact rules
 * are scoped with `:root[data-layout="compact"]`, so that they also reach
 * the dialogs rendered outside of `.app`.
 *
 * The compact layout is used:
 *   - when the URL carries `?layout=compact` (`?layout=desktop` forces the
 *     desktop layout), whatever the size of the window;
 *   - otherwise, when the viewport matches `COMPACT_MEDIA_QUERY` (phones in
 *     portrait and landscape, tablets in portrait), following rotations and
 *     window resizes. A page embedded in a frame keeps the desktop layout:
 *     its host page sizes the frame, and may request the compact layout
 *     with `?layout=compact`.
 */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type LayoutMode = "compact" | "desktop";

/** Viewports using the compact layout. */
export const COMPACT_MEDIA_QUERY = "(max-width: 899px), (max-height: 499px)";

/** Actions left out of the menus in the compact layout: they open panels
 *  or features that the compact layout does not show (toolbar, detached
 *  panels, AI Assistant) or that need a keyboard and a large screen. */
export const COMPACT_HIDDEN_ACTION_IDS: ReadonlySet<string> = new Set([
  "help.tour",
  "help.shortcuts",
  "view.show_toolbar",
  "view.notebook_floating",
  "view.macro_floating",
  "view.ai_assistant.toggle",
  "view.ai_assistant.settings",
]);

/** Layout forced by the `?layout=` URL parameter, if any. */
export function layoutOverride(search: string): LayoutMode | null {
  const value = new URLSearchParams(search).get("layout");
  return value === "compact" || value === "desktop" ? value : null;
}

/** Layout for the URL query `search`, the state of the compact media
 *  query and whether the page is embedded in a frame. */
export function resolveLayoutMode(
  search: string,
  compactMediaMatches: boolean,
  embedded = false,
): LayoutMode {
  const forced = layoutOverride(search);
  if (forced) return forced;
  return compactMediaMatches && !embedded ? "compact" : "desktop";
}

function compactMediaMatches(): boolean {
  return (
    typeof window.matchMedia === "function" &&
    window.matchMedia(COMPACT_MEDIA_QUERY).matches
  );
}

function isEmbedded(): boolean {
  try {
    return window.self !== window.top;
  } catch {
    return true;
  }
}

function currentLayoutMode(): LayoutMode {
  return resolveLayoutMode(
    window.location.search,
    compactMediaMatches(),
    isEmbedded(),
  );
}

function applyLayout(mode: LayoutMode): void {
  document.documentElement.setAttribute("data-layout", mode);
}

const LayoutContext = createContext<LayoutMode>("desktop");

/** Provider of the active layout mode. ``mode`` forces it (e.g. in tests);
 *  otherwise it follows the URL and the viewport. */
export function LayoutModeProvider({
  children,
  mode: forcedMode,
}: {
  children: ReactNode;
  mode?: LayoutMode;
}) {
  const [detected, setDetected] = useState<LayoutMode>(() =>
    currentLayoutMode(),
  );
  const mode = forcedMode ?? detected;

  useEffect(() => {
    applyLayout(mode);
  }, [mode]);

  useEffect(() => {
    if (forcedMode || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia(COMPACT_MEDIA_QUERY);
    const onChange = () => setDetected(currentLayoutMode());
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [forcedMode]);

  return (
    <LayoutContext.Provider value={mode}>{children}</LayoutContext.Provider>
  );
}

/** Active layout mode ("desktop" outside of a `LayoutModeProvider`). */
export function useLayoutMode(): LayoutMode {
  return useContext(LayoutContext);
}

/** True in the compact layout. */
export function useIsCompact(): boolean {
  return useLayoutMode() === "compact";
}

/** Apply the layout as early as possible, before React renders, so the
 *  first paint already uses it. Call once from `main.tsx`. */
export function initLayoutEarly(): void {
  applyLayout(currentLayoutMode());
}
