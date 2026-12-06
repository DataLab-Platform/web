import { act, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  isMobileOS,
  layoutOverride,
  LayoutModeProvider,
  resolveLayoutMode,
  useLayoutMode,
  useLayoutPreference,
  type LayoutInputs,
} from "../../../src/utils/layout";

const PHONE: LayoutInputs = {
  override: null,
  saved: "auto",
  embedded: false,
  mobileDevice: true,
  compactViewport: true,
};

const UA = {
  windows:
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
  mac: "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
  linux:
    "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36",
  android:
    "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36",
  iphone:
    "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
};

describe("isMobileOS", () => {
  it("recognizes phones and tablets", () => {
    expect(isMobileOS(UA.android, 5)).toBe(true);
    expect(isMobileOS(UA.iphone, 5)).toBe(true);
    // iPadOS presents itself as macOS, with a touch screen.
    expect(isMobileOS(UA.mac, 5)).toBe(true);
  });

  it("never takes a computer for a phone, even with a touch screen", () => {
    expect(isMobileOS(UA.windows, 10)).toBe(false);
    expect(isMobileOS(UA.linux, 10)).toBe(false);
    expect(isMobileOS(UA.mac, 0)).toBe(false);
  });
});

describe("resolveLayoutMode", () => {
  it("uses the compact layout on a phone or tablet with a small screen", () => {
    expect(resolveLayoutMode(PHONE)).toBe("compact");
    expect(resolveLayoutMode({ ...PHONE, compactViewport: false })).toBe(
      "desktop",
    );
  });

  it("keeps the desktop layout on a computer, whatever its window", () => {
    // E.g. a touch-screen Windows PC without keyboard, in a small window.
    expect(resolveLayoutMode({ ...PHONE, mobileDevice: false })).toBe(
      "desktop",
    );
  });

  it("applies the saved choice, then ?layout= over it", () => {
    expect(resolveLayoutMode({ ...PHONE, saved: "desktop" })).toBe("desktop");
    expect(
      resolveLayoutMode({ ...PHONE, mobileDevice: false, saved: "compact" }),
    ).toBe("compact");
    expect(
      resolveLayoutMode({ ...PHONE, saved: "desktop", override: "compact" }),
    ).toBe("compact");
  });

  it("keeps the desktop layout in a frame unless its URL requests it", () => {
    expect(resolveLayoutMode({ ...PHONE, embedded: true })).toBe("desktop");
    expect(
      resolveLayoutMode({ ...PHONE, embedded: true, saved: "compact" }),
    ).toBe("desktop");
    expect(
      resolveLayoutMode({ ...PHONE, embedded: true, override: "compact" }),
    ).toBe("compact");
  });

  it("reads ?layout= and ignores invalid values", () => {
    expect(layoutOverride("?lang=fr&layout=compact")).toBe("compact");
    expect(layoutOverride("?layout=desktop")).toBe("desktop");
    expect(layoutOverride("?layout=phone")).toBeNull();
  });
});

describe("LayoutModeProvider", () => {
  let matches = true;
  const listeners = new Set<() => void>();

  beforeEach(() => {
    matches = true;
    window.localStorage.clear();
    vi.stubGlobal(
      "matchMedia",
      vi.fn(() => ({
        get matches() {
          return matches;
        },
        addEventListener: (_: string, listener: () => void) =>
          listeners.add(listener),
        removeEventListener: (_: string, listener: () => void) =>
          listeners.delete(listener),
      })),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    listeners.clear();
    window.localStorage.clear();
    document.documentElement.removeAttribute("data-layout");
  });

  function stubUserAgent(userAgent: string, maxTouchPoints: number) {
    vi.stubGlobal("navigator", {
      ...window.navigator,
      userAgent,
      maxTouchPoints,
    });
  }

  function Probe() {
    const { preference, setPreference } = useLayoutPreference();
    return (
      <>
        <span data-testid="mode">{useLayoutMode()}</span>
        <span data-testid="preference">{preference}</span>
        <button type="button" onClick={() => setPreference("compact")}>
          compact
        </button>
        <button type="button" onClick={() => setPreference("desktop")}>
          desktop
        </button>
        <button type="button" onClick={() => setPreference("auto")}>
          auto
        </button>
      </>
    );
  }

  const mode = () => screen.getByTestId("mode").textContent;

  it("follows the viewport of a phone and marks the root element", () => {
    stubUserAgent(UA.android, 5);
    render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    expect(mode()).toBe("compact");
    expect(document.documentElement.dataset.layout).toBe("compact");

    // E.g. a tablet rotated to landscape.
    matches = false;
    act(() => listeners.forEach((listener) => listener()));
    expect(mode()).toBe("desktop");
    expect(document.documentElement.dataset.layout).toBe("desktop");
  });

  it("keeps a touch-screen computer in the desktop layout", () => {
    stubUserAgent(UA.windows, 10);
    render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    expect(mode()).toBe("desktop");
  });

  it("saves the Compact choice of View → Layout", () => {
    stubUserAgent(UA.windows, 10);
    render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    act(() => screen.getByRole("button", { name: "compact" }).click());
    expect(mode()).toBe("compact");
    expect(screen.getByTestId("preference").textContent).toBe("compact");
    expect(window.localStorage.getItem("datalab-web:layout")).toBe("compact");

    act(() => screen.getByRole("button", { name: "auto" }).click());
    expect(mode()).toBe("desktop");
    expect(window.localStorage.getItem("datalab-web:layout")).toBeNull();
  });

  it("keeps the Desktop choice of a phone until the page is reloaded", () => {
    // Saved, it could not be undone: the desktop menus are out of reach on
    // a phone.
    stubUserAgent(UA.android, 5);
    const { unmount } = render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    act(() => screen.getByRole("button", { name: "desktop" }).click());
    expect(mode()).toBe("desktop");
    expect(window.localStorage.getItem("datalab-web:layout")).toBeNull();
    unmount();

    render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    expect(mode()).toBe("compact");
  });

  it("uses the desktop layout outside of a provider", () => {
    render(<Probe />);
    expect(mode()).toBe("desktop");
  });
});
