import { describe, expect, it } from "vitest";

import { gestureRange } from "../../../src/utils/pinchZoom";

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
