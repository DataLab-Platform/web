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
