import { createElement, type ReactNode } from "react";
import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import {
  fitPlotTitle,
  getPlotlyThemeLayout,
  mergeAxis,
  plotTitleLayout,
  PLOT_TOP_MARGIN,
  usePlotlyTheme,
} from "../../../src/utils/plotlyTheme";
import { ThemeProvider } from "../../../src/utils/theme";

describe("usePlotlyTheme", () => {
  it("preserves layout identity when the theme is unchanged", () => {
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(ThemeProvider, null, children);
    const { result, rerender } = renderHook(() => usePlotlyTheme(), {
      wrapper,
    });
    const initial = result.current;

    rerender();

    expect(result.current).toBe(initial);
  });
});

describe("mergeAxis", () => {
  it("preserves caller-supplied axis options over the theme defaults", () => {
    const themed = getPlotlyThemeLayout("light").xaxis;
    const merged = mergeAxis(themed, { gridcolor: "#ff0000", title: "X" });
    expect(merged.gridcolor).toBe("#ff0000");
    // Caller-supplied keys are added, theme defaults remain.
    // ``title`` is not part of PlotlyThemeLayout, so we cast.
    expect((merged as { title: string }).title).toBe("X");
    expect(merged.linecolor).toBe(themed.linecolor);
  });
});

describe("fitPlotTitle", () => {
  // Spectroscopy demo: a 209 px title, a 312 px modebar and a 70 px left
  // margin, in the plot widths of 1920, 1280 and 1000 px windows.
  const metrics = { marginLeft: 70, titleWidth: 209, modebarWidth: 312 };

  it("keeps the title centered when it ends before the modebar", () => {
    expect(fitPlotTitle({ ...metrics, plotWidth: 1270 })).toBe("centered");
  });

  it("left-aligns the title when only this clears the modebar", () => {
    expect(fitPlotTitle({ ...metrics, plotWidth: 630 })).toBe("left");
  });

  it("moves the title under the modebar when nothing else clears it", () => {
    expect(fitPlotTitle({ ...metrics, plotWidth: 350 })).toBe("below");
  });

  it("switches exactly when the title would reach the modebar", () => {
    // Centered right edge (w + 209) / 2 vs modebar left w - 312 - 8.
    expect(fitPlotTitle({ ...metrics, plotWidth: 849 })).toBe("centered");
    expect(fitPlotTitle({ ...metrics, plotWidth: 848 })).toBe("left");
    // Left-aligned right edge 70 + 209 vs modebar left w - 312 - 8.
    expect(fitPlotTitle({ ...metrics, plotWidth: 599 })).toBe("left");
    expect(fitPlotTitle({ ...metrics, plotWidth: 598 })).toBe("below");
  });

  it("keeps the title centered without title or modebar", () => {
    expect(fitPlotTitle({ ...metrics, plotWidth: 350, titleWidth: 0 })).toBe(
      "centered",
    );
    expect(fitPlotTitle({ ...metrics, plotWidth: 350, modebarWidth: 0 })).toBe(
      "centered",
    );
  });
});

describe("plotTitleLayout", () => {
  it("raises the top margin only for a title under the modebar", () => {
    expect(plotTitleLayout("centered", "T")).toEqual({
      title: { text: "T" },
      marginTop: PLOT_TOP_MARGIN,
    });
    expect(plotTitleLayout("left", "T").marginTop).toBe(PLOT_TOP_MARGIN);
    expect(plotTitleLayout("left", "T").title).toMatchObject({
      x: 0,
      xref: "paper",
      xanchor: "left",
    });
    expect(plotTitleLayout("below", "T").marginTop).toBeGreaterThan(
      PLOT_TOP_MARGIN,
    );
  });
});
