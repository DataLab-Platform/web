import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  LayoutModeProvider,
  layoutOverride,
  resolveLayoutMode,
  useLayoutMode,
} from "../../../src/utils/layout";

describe("resolveLayoutMode", () => {
  it("follows the viewport without a ?layout= parameter", () => {
    expect(resolveLayoutMode("", true)).toBe("compact");
    expect(resolveLayoutMode("?preload=demos/ndt.h5", false)).toBe("desktop");
  });

  it("lets ?layout= force either layout", () => {
    expect(resolveLayoutMode("?layout=desktop", true)).toBe("desktop");
    expect(resolveLayoutMode("?lang=fr&layout=compact", false)).toBe("compact");
  });

  it("ignores invalid ?layout= values", () => {
    expect(layoutOverride("?layout=phone")).toBeNull();
    expect(resolveLayoutMode("?layout=phone", true)).toBe("compact");
  });

  it("keeps the desktop layout in a frame unless requested", () => {
    expect(resolveLayoutMode("", true, true)).toBe("desktop");
    expect(resolveLayoutMode("?layout=compact", false, true)).toBe("compact");
  });
});

describe("LayoutModeProvider", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.documentElement.removeAttribute("data-layout");
  });

  function Probe() {
    return <span data-testid="mode">{useLayoutMode()}</span>;
  }

  it("follows the compact media query and marks the root element", () => {
    let matches = true;
    const listeners = new Set<() => void>();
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
    render(
      <LayoutModeProvider>
        <Probe />
      </LayoutModeProvider>,
    );
    expect(screen.getByTestId("mode")).toHaveTextContent("compact");
    expect(document.documentElement.dataset.layout).toBe("compact");

    // E.g. a tablet rotated to landscape.
    matches = false;
    act(() => listeners.forEach((listener) => listener()));
    expect(screen.getByTestId("mode")).toHaveTextContent("desktop");
    expect(document.documentElement.dataset.layout).toBe("desktop");
  });

  it("uses the desktop layout outside of a provider", () => {
    render(<Probe />);
    expect(screen.getByTestId("mode")).toHaveTextContent("desktop");
  });
});
