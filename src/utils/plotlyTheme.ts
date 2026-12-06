/* Plotly theming helpers — keep our Plotly widgets in sync with the
 * application's light/dark theme.
 *
 * The hook returns a partial Plotly layout object (font + axis colors +
 * transparent backgrounds) that callers spread into their own ``layout``
 * prop, e.g.::
 *
 *     const plotlyTheme = usePlotlyTheme();
 *     <Plot layout={{ ...plotlyTheme, title: ... }} />
 */
import { useMemo } from "react";
import { useTheme, type ResolvedTheme } from "./theme";

export interface PlotlyThemeLayout {
  paper_bgcolor: string;
  plot_bgcolor: string;
  font: { color: string };
  xaxis: {
    gridcolor: string;
    zerolinecolor: string;
    linecolor: string;
    tickcolor: string;
  };
  yaxis: {
    gridcolor: string;
    zerolinecolor: string;
    linecolor: string;
    tickcolor: string;
  };
  legend: { font: { color: string } };
}

export function getPlotlyThemeLayout(theme: ResolvedTheme): PlotlyThemeLayout {
  if (theme === "dark") {
    return {
      paper_bgcolor: "rgba(0,0,0,0)",
      plot_bgcolor: "rgba(0,0,0,0)",
      font: { color: "#d4d4d4" },
      xaxis: {
        gridcolor: "#3c3c3c",
        zerolinecolor: "#5a5a5a",
        linecolor: "#858585",
        tickcolor: "#858585",
      },
      yaxis: {
        gridcolor: "#3c3c3c",
        zerolinecolor: "#5a5a5a",
        linecolor: "#858585",
        tickcolor: "#858585",
      },
      legend: { font: { color: "#d4d4d4" } },
    };
  }
  return {
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    font: { color: "#1f1f1f" },
    xaxis: {
      gridcolor: "#e0e0e0",
      zerolinecolor: "#bdbdbd",
      linecolor: "#444",
      tickcolor: "#444",
    },
    yaxis: {
      gridcolor: "#e0e0e0",
      zerolinecolor: "#bdbdbd",
      linecolor: "#444",
      tickcolor: "#444",
    },
    legend: { font: { color: "#1f1f1f" } },
  };
}

/** React hook returning Plotly layout fragments matching the active theme. */
export function usePlotlyTheme(): PlotlyThemeLayout {
  const { theme } = useTheme();
  return useMemo(() => getPlotlyThemeLayout(theme), [theme]);
}

/** Merge a per-axis theme partial with caller-supplied axis options. */
export function mergeAxis<T extends object>(
  themeAxis: PlotlyThemeLayout["xaxis"],
  axis: T,
): T & PlotlyThemeLayout["xaxis"] {
  return { ...themeAxis, ...axis };
}

/** Plotly ``config`` of the compact layout (touch screens): a modebar that
 *  stays visible (touch screens have no hover), with the buttons that are
 *  usable with a finger. Panning and zooming use touch gestures. */
export const COMPACT_PLOT_CONFIG = {
  displayModeBar: true,
  modeBarButtons: [["zoomIn2d", "zoomOut2d", "autoScale2d"]],
} as const;

/** Plot title of the compact layout: left-aligned and smaller, so that it
 *  does not run under the modebar of a narrow plot. */
export const COMPACT_PLOT_TITLE = {
  x: 0,
  xref: "paper",
  xanchor: "left",
  font: { size: 14 },
} as const;

/** Placement of the plot title of the desktop layout, whose modebar shows
 *  at the top right on hover, at the height of the title:
 *
 *  * ``centered``: the centered title ends before the modebar;
 *  * ``left``: the title, left-aligned on the plot area, ends before it;
 *  * ``below``: the title is centered under the modebar, in a higher top
 *    margin. */
export type PlotTitleFit = "centered" | "left" | "below";

export interface PlotTitleMetrics {
  /** Width of the whole plot (Plotly graph div), in px. */
  plotWidth: number;
  /** Left margin of the plot area, in px. */
  marginLeft: number;
  /** Rendered width of the title text, in px (0 without title). */
  titleWidth: number;
  /** Width of the modebar, in px (0 without modebar). */
  modebarWidth: number;
}

/** Room kept between the title and the modebar, which is itself 2 px away
 *  from the right edge of the plot. */
const PLOT_TITLE_MODEBAR_GAP = 8;

/** Top margin of the desktop plots, holding the title and the modebar. */
export const PLOT_TOP_MARGIN = 40;

/** Top margin of the desktop plots when the title is under the modebar. */
const PLOT_TOP_MARGIN_BELOW_MODEBAR = 64;

/** Place the title of a desktop plot so that the modebar never covers it. */
export function fitPlotTitle({
  plotWidth,
  marginLeft,
  titleWidth,
  modebarWidth,
}: PlotTitleMetrics): PlotTitleFit {
  if (titleWidth <= 0 || modebarWidth <= 0) return "centered";
  const modebarLeft = plotWidth - modebarWidth - PLOT_TITLE_MODEBAR_GAP;
  // Plotly centers the title on the whole plot (``xref: "container"``).
  if ((plotWidth + titleWidth) / 2 <= modebarLeft) return "centered";
  if (marginLeft + titleWidth <= modebarLeft) return "left";
  return "below";
}

/** Plotly ``title`` and top margin of a desktop plot for ``fit``. */
export function plotTitleLayout(
  fit: PlotTitleFit,
  text: string,
): { title: Record<string, unknown>; marginTop: number } {
  if (fit === "centered")
    return { title: { text }, marginTop: PLOT_TOP_MARGIN };
  const left = { text, x: 0, xref: "paper", xanchor: "left" };
  if (fit === "left") return { title: left, marginTop: PLOT_TOP_MARGIN };
  // Under the modebar, the title has the whole plot width: centering it
  // there keeps a long title within a very narrow plot.
  return {
    title: { text, y: 1, yref: "paper", yanchor: "bottom", pad: { b: 8 } },
    marginTop: PLOT_TOP_MARGIN_BELOW_MODEBAR,
  };
}

/** Below this plot width, the desktop modebar (about 312 px) wraps onto two
 *  rows: its secondary buttons are then removed. */
export const NARROW_MODEBAR_PLOT_WIDTH = 400;

/** Modebar buttons removed from narrow desktop plots; zooming, panning,
 *  drawing and axis reset stay available. */
export const NARROW_MODEBAR_REMOVED_BUTTONS = [
  "toImage",
  "sendDataToCloud",
  "zoomIn2d",
  "zoomOut2d",
];
