/* Layout mode — compact layout for phones and tablets.
 *
 * The active layout is applied as a `data-layout="compact"|"desktop"`
 * attribute on `<html>`, which CSS in `styles.css` consumes: compact rules
 * are scoped with `:root[data-layout="compact"]`, so that they also reach
 * the dialogs rendered outside of `.app`. Outside of the compact layout,
 * nothing changes: the desktop layout is the one of computers.
 *
 * The layout is, by priority:
 *   1. the `?layout=compact|desktop` URL parameter, or the **Desktop**
 *      choice of View → Layout, for this page load;
 *   2. the **Compact** choice of View → Layout, saved in the browser
 *      (`localStorage`);
 *   3. otherwise ("Automatic"), the compact layout on phones and tablets
 *      only: a phone or tablet operating system (Android, iOS, iPadOS), a
 *      touch screen as primary pointer and a small viewport
 *      (`COMPACT_MEDIA_QUERY`), following rotations. A computer never
 *      switches automatically, whatever the size of its window, even with
 *      a touch screen.
 *
 * The Desktop choice is not saved: on a computer, Automatic already gives
 * the desktop layout, and on a phone a saved Desktop choice could not be
 * undone, the menus of the desktop layout being out of reach on its small
 * screen.
 *
 * A page embedded in a frame keeps the desktop layout (its host page sizes
 * the frame) and ignores the saved choice, which belongs to standalone
 * pages; its URL may request the compact layout.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type LayoutMode = "compact" | "desktop";
/** Choice of View → Layout: "auto" follows the device. */
export type LayoutPreference = "auto" | LayoutMode;

/** Small viewports whose primary pointer is a finger. */
export const COMPACT_MEDIA_QUERY =
  "(pointer: coarse) and (max-width: 899px), (pointer: coarse) and (max-height: 499px)";

const STORAGE_KEY = "datalab-web:layout";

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

/** True for the operating systems of phones and tablets. */
export function isMobileOS(userAgent: string, maxTouchPoints: number): boolean {
  if (/Android|iPhone|iPad|iPod/i.test(userAgent)) return true;
  // iPadOS presents itself as macOS: unlike Macs, iPads have a touch screen.
  return /Macintosh/.test(userAgent) && maxTouchPoints > 1;
}

export interface LayoutInputs {
  /** Layout forced for this page load (URL, Desktop choice, or any choice
   *  made in a frame). */
  override: LayoutMode | null;
  /** Saved choice of View → Layout ("compact" or "auto"). */
  saved: LayoutPreference;
  /** The page is embedded in a frame. */
  embedded: boolean;
  /** Phone or tablet operating system (see :func:`isMobileOS`). */
  mobileDevice: boolean;
  /** The viewport matches :data:`COMPACT_MEDIA_QUERY`. */
  compactViewport: boolean;
}

/** Layout for ``inputs`` (see the module documentation). */
export function resolveLayoutMode(inputs: LayoutInputs): LayoutMode {
  if (inputs.override) return inputs.override;
  if (inputs.embedded) return "desktop";
  if (inputs.saved !== "auto") return inputs.saved;
  return inputs.mobileDevice && inputs.compactViewport ? "compact" : "desktop";
}

function readSavedPreference(): LayoutPreference {
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "compact"
      ? "compact"
      : "auto";
  } catch {
    return "auto";
  }
}

function writeSavedPreference(preference: LayoutPreference): void {
  try {
    if (preference === "compact") {
      window.localStorage.setItem(STORAGE_KEY, preference);
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    /* ignore — localStorage may be unavailable */
  }
}

function compactViewportMatches(): boolean {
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

function isMobileDevice(): boolean {
  return isMobileOS(navigator.userAgent, navigator.maxTouchPoints ?? 0);
}

/** Viewport settings of the compact layout: it pads the safe areas
 *  (notches), and the on-screen keyboard resizes the layout viewport so
 *  that a focused field stays visible (Chrome on Android). */
const VIEWPORT_DESKTOP = "width=device-width, initial-scale=1.0";
const VIEWPORT_COMPACT = `${VIEWPORT_DESKTOP}, viewport-fit=cover, interactive-widget=resizes-content`;

function applyLayout(mode: LayoutMode): void {
  document.documentElement.setAttribute("data-layout", mode);
  const viewport = document.querySelector('meta[name="viewport"]');
  viewport?.setAttribute(
    "content",
    mode === "compact" ? VIEWPORT_COMPACT : VIEWPORT_DESKTOP,
  );
}

interface LayoutContextValue {
  mode: LayoutMode;
  /** Choice shown in View → Layout. */
  preference: LayoutPreference;
  setPreference: (preference: LayoutPreference) => void;
}

const LayoutContext = createContext<LayoutContextValue>({
  mode: "desktop",
  preference: "auto",
  setPreference: () => undefined,
});

/** Provider of the active layout mode. ``mode`` forces it (e.g. in tests);
 *  otherwise it follows the URL, the saved choice and the device. */
export function LayoutModeProvider({
  children,
  mode: forcedMode,
}: {
  children: ReactNode;
  mode?: LayoutMode;
}) {
  const [embedded] = useState(isEmbedded);
  const [mobileDevice] = useState(isMobileDevice);
  const [saved, setSaved] = useState(readSavedPreference);
  const [override, setOverride] = useState(() =>
    layoutOverride(window.location.search),
  );
  const [compactViewport, setCompactViewport] = useState(
    compactViewportMatches,
  );
  const mode =
    forcedMode ??
    resolveLayoutMode({
      override,
      saved,
      embedded,
      mobileDevice,
      compactViewport,
    });

  useEffect(() => {
    applyLayout(mode);
  }, [mode]);

  useEffect(() => {
    if (forcedMode || typeof window.matchMedia !== "function") return;
    const mql = window.matchMedia(COMPACT_MEDIA_QUERY);
    const onChange = () => setCompactViewport(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [forcedMode]);

  // A choice made in the menu replaces ``?layout=``. Only Compact is saved
  // (see the module documentation), and not in a frame: the saved choice
  // belongs to standalone pages.
  const setPreference = useCallback(
    (preference: LayoutPreference) => {
      if (embedded) {
        setOverride(preference === "auto" ? null : preference);
        return;
      }
      writeSavedPreference(preference);
      setSaved(preference === "compact" ? "compact" : "auto");
      setOverride(preference === "desktop" ? "desktop" : null);
    },
    [embedded],
  );

  const value = useMemo<LayoutContextValue>(
    () => ({
      mode,
      preference: override ?? (embedded ? "auto" : saved),
      setPreference,
    }),
    [mode, override, embedded, saved, setPreference],
  );

  return (
    <LayoutContext.Provider value={value}>{children}</LayoutContext.Provider>
  );
}

/** Active layout mode ("desktop" outside of a `LayoutModeProvider`). */
export function useLayoutMode(): LayoutMode {
  return useContext(LayoutContext).mode;
}

/** True in the compact layout. */
export function useIsCompact(): boolean {
  return useLayoutMode() === "compact";
}

/** Choice of View → Layout and its setter. */
export function useLayoutPreference(): Pick<
  LayoutContextValue,
  "preference" | "setPreference"
> {
  const { preference, setPreference } = useContext(LayoutContext);
  return { preference, setPreference };
}

/** Apply the layout as early as possible, before React renders, so the
 *  first paint already uses it. Call once from `main.tsx`. */
export function initLayoutEarly(): void {
  applyLayout(
    resolveLayoutMode({
      override: layoutOverride(window.location.search),
      saved: readSavedPreference(),
      embedded: isEmbedded(),
      mobileDevice: isMobileDevice(),
      compactViewport: compactViewportMatches(),
    }),
  );
}
