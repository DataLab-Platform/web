import { renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import {
  gestureRange,
  usePinchZoom,
  type PlotlyGraphDiv,
} from "../../../src/utils/pinchZoom";

describe("gestureRange", () => {
  it("zooms around the point under the fingers", () => {
    // Fingers at 25 % of [0, 100]: the value 25 stays under them.
    const range = gestureRange([0, 100], 0.25, 0.25, 2);
    expect(range).toEqual([12.5, 62.5]);
  });

  it("pans with the fingers without changing the span", () => {
    // Fingers moved from the middle to 3/4 of the axis: the value 50 follows.
    const range = gestureRange([0, 100], 0.5, 0.75, 1);
    expect(range).toEqual([-25, 75]);
  });

  it("keeps a reversed range reversed (image Y axis)", () => {
    const range = gestureRange([512, 0], 0.5, 0.5, 4);
    expect(range).toEqual([320, 192]);
  });

  it("works on logarithmic axes, whose Plotly range is in decades", () => {
    // [1, 1000] shown as [0, 3]: zooming 3x around 10 (1/3) gives [~4.6, ~46].
    const [start, end] = gestureRange([0, 3], 1 / 3, 1 / 3, 3);
    expect(start).toBeCloseTo(2 / 3);
    expect(end).toBeCloseTo(5 / 3);
  });
});

describe("usePinchZoom", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    document.body.replaceChildren();
  });

  /** A plot whose 100 x 100 px area shows [0, 100] on both axes, the frames
   *  of the gesture being run by the returned ``flushFrames``. */
  function setUp(onChange: (...args: unknown[]) => void) {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
      frames.push(callback),
    );
    vi.stubGlobal("cancelAnimationFrame", vi.fn());
    const graph = document.createElement("div") as PlotlyGraphDiv;
    graph._fullLayout = {
      _subplots: { cartesian: ["xy"] },
      xaxis: { range: [0, 100], _offset: 0, _length: 100 },
      yaxis: { range: [0, 100], _offset: 0, _length: 100 },
    };
    document.body.appendChild(graph);
    const hook = renderHook(
      ({ enabled }) => usePinchZoom(() => graph, { enabled, onChange }),
      { initialProps: { enabled: true } },
    );
    const touch = (type: string, x: number) => {
      const event = new Event(type, { bubbles: true, cancelable: true });
      Object.defineProperty(event, "touches", {
        value: [{ clientX: x, clientY: 50 }],
      });
      graph.dispatchEvent(event);
    };
    const flushFrames = () => frames.splice(0).forEach((frame) => frame(0));
    return { hook, touch, flushFrames, graph };
  }

  it("leaves touches to Plotly while disabled (desktop layout)", () => {
    const onChange = vi.fn();
    const { hook, touch, graph } = setUp(onChange);
    const plotly = vi.fn();
    graph.addEventListener("touchstart", plotly);
    touch("touchstart", 50);
    expect(plotly).not.toHaveBeenCalled(); // Enabled: the gesture owns it.

    hook.rerender({ enabled: false });
    touch("touchstart", 50);
    touch("touchmove", 80);
    expect(plotly).toHaveBeenCalledOnce();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("finishes a gesture interrupted by disabling the hook", () => {
    // E.g. a tablet rotated during a pan, switching to the desktop layout:
    // the end of the gesture is not received anymore.
    const onChange = vi.fn();
    const { hook, touch, flushFrames } = setUp(onChange);
    touch("touchstart", 50);
    touch("touchmove", 70); // Beyond the tap slop: the pan starts here.
    touch("touchmove", 80);
    flushFrames();
    const ranges = { xKey: "xaxis", yKey: "yaxis", x: [-10, 90], y: [0, 100] };
    expect(onChange.mock.calls).toEqual([[ranges, false]]);
    hook.rerender({ enabled: false });
    expect(onChange.mock.calls).toEqual([
      [ranges, false],
      [ranges, true],
    ]);
  });

  it("leaves the view unchanged when a tap is interrupted", () => {
    const onChange = vi.fn();
    const { hook, touch } = setUp(onChange);
    touch("touchstart", 50);
    hook.unmount();
    expect(onChange).not.toHaveBeenCalled();
  });
});
