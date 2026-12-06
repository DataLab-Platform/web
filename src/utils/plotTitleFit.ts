/* Placement of the title of desktop plots, next to their modebar.
 *
 * The modebar of the desktop layout shows at the top right on hover, at the
 * height of the centered title: in a narrow plot, it covers the title. The
 * hook measures the plot, its title and its modebar after each Plotly render
 * and when the plot is resized, and returns where the title fits (see
 * ``fitPlotTitle``) and whether the modebar must lose its secondary buttons
 * to stay on one row.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import {
  fitPlotTitle,
  NARROW_MODEBAR_PLOT_WIDTH,
  type PlotTitleFit,
} from "./plotlyTheme";

export interface PlotTitleFitState {
  fit: PlotTitleFit;
  narrowModebar: boolean;
}

const INITIAL_STATE: PlotTitleFitState = {
  fit: "centered",
  narrowModebar: false,
};

function titleWidth(gd: HTMLElement): number {
  const title = gd.querySelector<SVGGraphicsElement>(".gtitle");
  if (!title) return 0;
  try {
    return title.getBBox().width;
  } catch {
    // ``getBBox`` throws for elements that are not rendered (Firefox).
    return 0;
  }
}

/** Track the title placement of a desktop plot: pass ``trackPlot`` the graph
 *  div of each Plotly render (``onInitialized`` and ``onUpdate``). */
export function usePlotTitleFit(): PlotTitleFitState & {
  trackPlot: (gd: unknown) => void;
} {
  const [state, setState] = useState<PlotTitleFitState>(INITIAL_STATE);
  const gdRef = useRef<HTMLElement | null>(null);
  const observerRef = useRef<ResizeObserver | null>(null);

  const evaluate = useCallback(() => {
    const gd = gdRef.current;
    if (!gd?.isConnected) return;
    const plotWidth = gd.getBoundingClientRect().width;
    if (plotWidth <= 0) return;
    const fullLayout = (gd as { _fullLayout?: { margin?: { l?: number } } })
      ._fullLayout;
    const modebar = gd.querySelector<HTMLElement>(".modebar");
    const fit = fitPlotTitle({
      plotWidth,
      marginLeft: fullLayout?.margin?.l ?? 0,
      titleWidth: titleWidth(gd),
      modebarWidth: modebar?.getBoundingClientRect().width ?? 0,
    });
    const narrowModebar = plotWidth < NARROW_MODEBAR_PLOT_WIDTH;
    setState((current) =>
      current.fit === fit && current.narrowModebar === narrowModebar
        ? current
        : { fit, narrowModebar },
    );
  }, []);

  const trackPlot = useCallback(
    (gd: unknown) => {
      const element = gd as HTMLElement;
      if (gdRef.current !== element) {
        observerRef.current?.disconnect();
        observerRef.current = null;
        gdRef.current = element;
        if (typeof ResizeObserver !== "undefined") {
          observerRef.current = new ResizeObserver(evaluate);
          observerRef.current.observe(element);
        }
      }
      evaluate();
    },
    [evaluate],
  );

  useEffect(
    () => () => {
      observerRef.current?.disconnect();
      observerRef.current = null;
      gdRef.current = null;
    },
    [],
  );

  return { ...state, trackPlot };
}
