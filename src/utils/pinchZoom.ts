/* Touch gestures on Plotly plots — pan with one finger, zoom (and pan) with
 * two fingers — used by the compact layout (phones, tablets).
 *
 * Plotly has no pinch zoom, and its own touch drag (box zoom, or pan) is
 * not usable on images, whose view range is controlled by ``ImagePlot``.
 * The gesture is therefore handled here: touches starting on the plot area
 * are kept from Plotly, and the gesture computes the axis ranges of the
 * subplot under the fingers. Taps still reach Plotly (as emulated mouse
 * events), so that hover labels and double-tap autoscale keep working, and
 * so do touches on the modebar.
 */
import { useEffect, useRef } from "react";

import { loadPlotly } from "./plotlyLoader";

export type AxisRange = [number, number];

/** Axis ranges of one subplot, e.g. ``xaxis`` / ``yaxis2``. */
export interface TouchViewRanges {
  xKey: string;
  yKey: string;
  x: AxisRange;
  y: AxisRange;
}

/**
 * Range of an axis during a gesture. The data point that was at
 * ``startFraction`` of the axis when the gesture started (0 at the start of
 * the axis, 1 at its end) moves to ``currentFraction``, and the span is
 * divided by ``scale`` (above 1: zoom in). The range may be reversed (e.g.
 * the Y axis of images), and logarithmic axes work as is, Plotly giving
 * their range in decades.
 */
export function gestureRange(
  range: readonly [number, number],
  startFraction: number,
  currentFraction: number,
  scale: number,
): AxisRange {
  const anchor = range[0] + startFraction * (range[1] - range[0]);
  const span = (range[1] - range[0]) / scale;
  const start = anchor - currentFraction * span;
  return [start, start + span];
}

/** Smallest and largest zoom factor of one gesture. */
const MIN_SCALE = 0.02;
const MAX_SCALE = 50;
/** Moves below this distance (CSS px) are taps, not pans. */
const TAP_SLOP = 8;

interface PlotlyAxis {
  range?: unknown[];
  _offset?: number;
  _length?: number;
}

/** Plotly graph div, with the internals read by the gesture. */
export interface PlotlyGraphDiv extends HTMLElement {
  _fullLayout?: {
    _subplots?: { cartesian?: string[] };
    [key: string]: unknown;
  };
}

interface AxisState {
  range: AxisRange;
  offset: number;
  length: number;
}

interface Gesture {
  graph: PlotlyGraphDiv;
  xKey: string;
  yKey: string;
  x: AxisState;
  y: AxisState;
  /** Gesture center at start, as axis fractions. */
  fx: number;
  fy: number;
  /** Distance between the two first fingers at start (two-finger gesture). */
  distance: number | null;
  startClient: { x: number; y: number };
  moved: boolean;
  latest: TouchViewRanges | null;
}

function numericRange(range: unknown[] | undefined): AxisRange | null {
  if (!range || range.length !== 2) return null;
  const [a, b] = range;
  return typeof a === "number" &&
    typeof b === "number" &&
    Number.isFinite(a) &&
    Number.isFinite(b) &&
    a !== b
    ? [a, b]
    : null;
}

function center(touches: TouchList): { x: number; y: number } {
  if (touches.length < 2) {
    return { x: touches[0].clientX, y: touches[0].clientY };
  }
  return {
    x: (touches[0].clientX + touches[1].clientX) / 2,
    y: (touches[0].clientY + touches[1].clientY) / 2,
  };
}

function distance(touches: TouchList): number | null {
  if (touches.length < 2) return null;
  return Math.hypot(
    touches[0].clientX - touches[1].clientX,
    touches[0].clientY - touches[1].clientY,
  );
}

/** Axis fractions of a client point (Y measured from the bottom). */
function fractions(
  gesture: Pick<Gesture, "graph" | "x" | "y">,
  point: { x: number; y: number },
): { fx: number; fy: number } {
  const rect = gesture.graph.getBoundingClientRect();
  return {
    fx: (point.x - rect.left - gesture.x.offset) / gesture.x.length,
    fy: 1 - (point.y - rect.top - gesture.y.offset) / gesture.y.length,
  };
}

/** Start (or restart, when fingers are added or lifted) a gesture on the
 *  subplot under the fingers. ``current`` are the ranges applied by the
 *  gesture so far, which Plotly may not have drawn yet. */
function startGesture(
  graph: PlotlyGraphDiv,
  touches: TouchList,
  current: TouchViewRanges | null,
): Gesture | null {
  const layout = graph._fullLayout;
  if (!layout) return null;
  const point = center(touches);
  const rect = graph.getBoundingClientRect();
  const subplots = layout._subplots?.cartesian ?? ["xy"];
  const candidates: Gesture[] = [];
  for (const id of subplots) {
    const match = /^x(\d*)y(\d*)$/.exec(id);
    if (!match) continue;
    const xKey = `xaxis${match[1]}`;
    const yKey = `yaxis${match[2]}`;
    const xa = layout[xKey] as PlotlyAxis | undefined;
    const ya = layout[yKey] as PlotlyAxis | undefined;
    const sameAxes = current?.xKey === xKey && current.yKey === yKey;
    const xRange = sameAxes ? current.x : numericRange(xa?.range);
    const yRange = sameAxes ? current.y : numericRange(ya?.range);
    if (!xa?._length || !ya?._length || !xRange || !yRange) continue;
    const gesture: Gesture = {
      graph,
      xKey,
      yKey,
      x: { range: xRange, offset: xa._offset ?? 0, length: xa._length },
      y: { range: yRange, offset: ya._offset ?? 0, length: ya._length },
      fx: 0,
      fy: 0,
      distance: distance(touches),
      startClient: point,
      moved: current !== null,
      latest: sameAxes ? current : null,
    };
    ({ fx: gesture.fx, fy: gesture.fy } = fractions(gesture, point));
    const inside =
      point.x >= rect.left + gesture.x.offset &&
      point.x <= rect.left + gesture.x.offset + gesture.x.length &&
      point.y >= rect.top + gesture.y.offset &&
      point.y <= rect.top + gesture.y.offset + gesture.y.length;
    if (inside) return gesture;
    candidates.push(gesture);
  }
  return candidates[0] ?? null;
}

function rangesFor(gesture: Gesture, touches: TouchList): TouchViewRanges {
  const point = center(touches);
  const { fx, fy } = fractions(gesture, point);
  const current = distance(touches);
  const scale =
    gesture.distance && current
      ? Math.min(MAX_SCALE, Math.max(MIN_SCALE, current / gesture.distance))
      : 1;
  return {
    xKey: gesture.xKey,
    yKey: gesture.yKey,
    x: gestureRange(gesture.x.range, gesture.fx, fx, scale),
    y: gestureRange(gesture.y.range, gesture.fy, fy, scale),
  };
}

/** Apply ``ranges`` to ``graph`` with ``Plotly.relayout``. */
export function relayoutRanges(
  graph: HTMLElement,
  ranges: TouchViewRanges,
): void {
  void loadPlotly()
    .then((Plotly) => {
      if (!graph.isConnected) return;
      return Plotly.relayout(
        graph as never,
        {
          [`${ranges.xKey}.range`]: ranges.x,
          [`${ranges.yKey}.range`]: ranges.y,
        } as never,
      );
    })
    .catch((error: unknown) => {
      if (graph.isConnected) {
        console.error("Failed to update Plotly view range:", error);
      }
    });
}

export interface PinchZoomOptions {
  /** Handle the gestures (e.g. not while drawing regions of interest). */
  enabled: boolean;
  /** Apply the ranges: ``final`` is false while the fingers move, true
   *  once they are lifted or the gesture is interrupted (hook disabled or
   *  unmounted). Defaults to :func:`relayoutRanges`. */
  onChange?: (ranges: TouchViewRanges, final: boolean) => void;
}

/**
 * Pan and pinch-zoom the Plotly graph found by ``getGraph`` with touch
 * gestures starting on its plot area. Nothing is listened to while
 * ``enabled`` is false: the plot then behaves as Plotly makes it.
 */
export function usePinchZoom(
  getGraph: () => PlotlyGraphDiv | null,
  { enabled, onChange }: PinchZoomOptions,
): void {
  const getGraphRef = useRef(getGraph);
  getGraphRef.current = getGraph;
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!enabled) return;
    // The window gets the touches first (capture phase), so that Plotly,
    // whose listeners are on the plot, never starts its own touch drag.
    const host = window;
    let gesture: Gesture | null = null;
    let frame: number | null = null;

    const apply = (ranges: TouchViewRanges, final: boolean) => {
      const handler = onChangeRef.current;
      if (handler) handler(ranges, final);
      else if (gesture) relayoutRanges(gesture.graph, ranges);
    };
    const cancelFrame = () => {
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    };

    const onStart = (event: TouchEvent) => {
      const graph = getGraphRef.current();
      const target = event.target as Element | null;
      if (!graph || !target || !graph.contains(target)) return;
      if (target.closest(".modebar")) return;
      const next = startGesture(graph, event.touches, gesture?.latest ?? null);
      if (!next) return;
      // Plotly must not start its own touch drag: the gesture owns it.
      event.stopPropagation();
      gesture = next;
    };

    const onMove = (event: TouchEvent) => {
      if (!gesture) return;
      if (!gesture.moved) {
        const point = center(event.touches);
        const moved =
          event.touches.length > 1 ||
          Math.hypot(
            point.x - gesture.startClient.x,
            point.y - gesture.startClient.y,
          ) > TAP_SLOP;
        // A tap stays a tap (Plotly gets its emulated mouse events).
        if (!moved) return;
        event.preventDefault();
        // Restart from the current position: no jump of the tap slop.
        gesture = startGesture(gesture.graph, event.touches, null);
        if (gesture) gesture.moved = true;
        return;
      }
      event.preventDefault();
      gesture.latest = rangesFor(gesture, event.touches);
      if (frame === null) {
        frame = requestAnimationFrame(() => {
          frame = null;
          if (gesture?.latest) apply(gesture.latest, false);
        });
      }
    };

    const onEnd = (event: TouchEvent) => {
      if (!gesture) return;
      if (event.touches.length > 0) {
        // A finger remains: go on with it from the current ranges.
        if (gesture.moved) {
          gesture =
            startGesture(gesture.graph, event.touches, gesture.latest) ??
            gesture;
        }
        return;
      }
      cancelFrame();
      const finished = gesture;
      if (finished.moved && finished.latest) apply(finished.latest, true);
      gesture = null;
    };

    host.addEventListener("touchstart", onStart, {
      capture: true,
      passive: true,
    });
    host.addEventListener("touchmove", onMove, {
      capture: true,
      passive: false,
    });
    host.addEventListener("touchend", onEnd, { capture: true });
    host.addEventListener("touchcancel", onEnd, { capture: true });
    return () => {
      cancelFrame();
      // Disabled or unmounted during a gesture (e.g. a rotation switching to
      // the desktop layout): its end will not be received, so finish it now.
      const interrupted = gesture;
      if (interrupted?.moved && interrupted.latest) {
        apply(interrupted.latest, true);
      }
      gesture = null;
      host.removeEventListener("touchstart", onStart, { capture: true });
      host.removeEventListener("touchmove", onMove, { capture: true });
      host.removeEventListener("touchend", onEnd, { capture: true });
      host.removeEventListener("touchcancel", onEnd, { capture: true });
    };
  }, [enabled]);
}
