import { test, expect, type Page } from "@playwright/test";
import { waitForRuntimeReady } from "./fixtures";

/**
 * Narrow plot area of the desktop layout (issue #152): with the object tree
 * and the side panel open, a window a little smaller than full HD leaves a
 * narrow central area.
 *
 *   * The Plot / Macros / Notebooks tabs stay within the central area
 *     instead of being drawn over the tabs of the side panel.
 *   * The plot title stays clear of the modebar shown on hover, and the
 *     modebar stays on one row, for signals and images.
 */

interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

const WIDTHS = [1280, 1000, 900];

async function box(page: Page, selector: string): Promise<Box> {
  const b = await page.locator(selector).first().boundingBox();
  expect(b, selector).not.toBeNull();
  return {
    left: b!.x,
    top: b!.y,
    right: b!.x + b!.width,
    bottom: b!.y + b!.height,
  };
}

function overlap(a: Box, b: Box): boolean {
  return (
    a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
  );
}

async function expectTabsWithinPlotArea(page: Page): Promise<void> {
  const area = await box(page, ".plot-area");
  const tabs = page.locator(".central-view-switcher-tab");
  await expect(tabs).toHaveCount(3);
  for (let i = 0; i < 3; i++) {
    const tab = await tabs.nth(i).boundingBox();
    expect(tab!.x + tab!.width).toBeLessThanOrEqual(area.right + 0.5);
  }
}

async function expectTitleClearOfModebar(page: Page): Promise<void> {
  const plot = page.locator(".js-plotly-plot").first();
  const gd = await box(page, ".js-plotly-plot");
  // The modebar only shows on hover.
  await page.mouse.move((gd.left + gd.right) / 2, (gd.top + gd.bottom) / 2);
  await expect(plot.locator(".modebar")).toBeVisible();
  // The title placement follows the plot width after a render.
  await expect
    .poll(async () =>
      overlap(
        await box(page, ".js-plotly-plot .gtitle"),
        await box(page, ".js-plotly-plot .modebar"),
      ),
    )
    .toBe(false);
  const modebar = await box(page, ".js-plotly-plot .modebar");
  expect(modebar.bottom - modebar.top, "modebar on one row").toBeLessThan(30);
}

test("narrow plot area keeps the tabs and the plot title readable", async ({
  page,
}) => {
  test.setTimeout(240_000);
  // Signals of the Spectroscopy demo, then images of the NDT demo.
  for (const [demo, kind] of [
    ["spectroscopy", 0],
    ["ndt", 1],
  ] as const) {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(`/?preload=demos/${demo}.h5`);
    await waitForRuntimeReady(page);
    await expect(page.getByText(`Loaded workspace ${demo}.h5`)).toBeVisible();
    await page.locator(".tree-kind-switcher-tab").nth(kind).click();
    await expect(page.locator(".js-plotly-plot .gtitle").first()).toBeVisible();
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
      await expectTabsWithinPlotArea(page);
      await expectTitleClearOfModebar(page);
    }
  }

  // Narrow central area: icon-only tabs, still named for assistive
  // technologies and with a tooltip.
  await page.setViewportSize({ width: 900, height: 800 });
  const notebooks = page
    .getByRole("tablist", { name: "Central view" })
    .getByRole("tab", { name: "Notebooks" });
  await expect(notebooks).toHaveAttribute("title", "Notebooks");
  await expect(
    notebooks.locator(".central-view-switcher-tab-label"),
  ).toBeHidden();
});
