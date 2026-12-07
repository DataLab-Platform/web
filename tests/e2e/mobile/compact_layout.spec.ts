import {
  devices,
  expect,
  test,
  type Browser,
  type BrowserContext,
  type Page,
  type TestInfo,
} from "@playwright/test";

import { waitForRuntimeReady } from "../fixtures";
import type { DataLabRuntime } from "../../../src/runtime/runtime";

declare global {
  interface Window {
    runtime: DataLabRuntime;
  }
}

/**
 * DataLab-Web is usable with a finger on a phone: the compact layout shows
 * one panel at a time above a tab bar, the menus in a drawer, dialogs that
 * fit the screen and plots that pan and zoom with touch gestures; Python
 * only runs the workspace kernel. Runs on emulated phones only, in the
 * ``mobile-chromium`` and ``mobile-webkit`` projects
 * (``npm run test:e2e:mobile``).
 */

const PLOT = ".plot-area .js-plotly-plot";

/** Open ``url`` on the phone of the project, booting Pyodide once for the
 *  tests of a ``describe`` (``beforeAll`` has no ``page`` fixture). */
async function openOnPhone(
  browser: Browser,
  testInfo: TestInfo,
  url: string,
): Promise<{ context: BrowserContext; page: Page }> {
  const phone =
    testInfo.project.name === "mobile-webkit"
      ? devices["iPhone 13"]
      : devices["Pixel 7"];
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { defaultBrowserType, ...options } = phone;
  const context = await browser.newContext({
    ...options,
    baseURL: testInfo.project.use.baseURL,
  });
  const page = await context.newPage();
  await page.goto(url);
  await waitForRuntimeReady(page);
  return { context, page };
}

function signalCount(page: Page): Promise<number> {
  return page.evaluate(async () => (await window.runtime.listSignals()).length);
}

/** Axis ranges of the plot shown in the central area, once Plotly has
 *  drawn it (a new result remounts the plot). */
async function plotRanges(page: Page): Promise<{ x: number[]; y: number[] }> {
  const ranges = await page.waitForFunction((selector) => {
    const graph = document.querySelector(selector) as unknown as {
      _fullLayout?: { xaxis: { range: number[] }; yaxis: { range: number[] } };
    } | null;
    const layout = graph?._fullLayout;
    return layout
      ? { x: [...layout.xaxis.range], y: [...layout.yaxis.range] }
      : null;
  }, PLOT);
  return ranges.jsonValue();
}

/** Spread two fingers from 80 to 240 px apart at the center of the plot
 *  area (touch events of the Chrome DevTools Protocol). */
async function pinchOut(page: Page): Promise<void> {
  const center = await page.evaluate((selector) => {
    const graph = document.querySelector(selector) as unknown as HTMLElement & {
      _fullLayout: {
        xaxis: { _offset: number; _length: number };
        yaxis: { _offset: number; _length: number };
      };
    };
    const rect = graph.getBoundingClientRect();
    const { xaxis, yaxis } = graph._fullLayout;
    return {
      x: rect.left + xaxis._offset + xaxis._length / 2,
      y: rect.top + yaxis._offset + yaxis._length / 2,
    };
  }, PLOT);
  const cdp = await page.context().newCDPSession(page);
  const fingers = (spread: number) => [
    { x: center.x - spread / 2, y: center.y, id: 0 },
    { x: center.x + spread / 2, y: center.y, id: 1 },
  ];
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: fingers(80),
  });
  for (let spread = 100; spread <= 240; spread += 20) {
    await cdp.send("Input.dispatchTouchEvent", {
      type: "touchMove",
      touchPoints: fingers(spread),
    });
    await page.waitForTimeout(30);
  }
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await cdp.detach();
}

function span(range: number[]): number {
  return Math.abs(range[1] - range[0]);
}

test.describe("compact layout on a phone — signals", () => {
  test.describe.configure({ mode: "serial" });
  let context: BrowserContext;
  let page: Page;

  test.beforeAll(async ({ browser }, testInfo) => {
    testInfo.setTimeout(300_000);
    ({ context, page } = await openOnPhone(
      browser,
      testInfo,
      "/?lang=en&preload=demos/spectroscopy.h5",
    ));
    await expect.poll(() => signalCount(page), { timeout: 60_000 }).toBe(1);
  });

  test.afterAll(async () => {
    await context?.close();
  });

  test("shows the plot full width, without horizontal scrolling", async () => {
    await expect(page.locator("html")).toHaveAttribute(
      "data-layout",
      "compact",
    );
    await expect(page.locator(".workspace")).toHaveAttribute(
      "data-compact-pane",
      "plot",
    );
    await expect(page.locator(PLOT)).toBeVisible();
    await expect(page.locator(".workspace > aside.panel")).toBeHidden();
    await expect(page.locator(".workspace > .side-panel")).toBeHidden();
    const sizes = await page.evaluate(
      (selector) => ({
        plot: document.querySelector(selector)!.getBoundingClientRect().width,
        page: document.documentElement.scrollWidth,
        viewport: window.innerWidth,
      }),
      PLOT,
    );
    expect(sizes.page).toBeLessThanOrEqual(sizes.viewport);
    expect(sizes.plot).toBeGreaterThan(sizes.viewport * 0.95);
  });

  test("switches panels with the tab bar and shows a tapped object", async () => {
    const tab = (pane: string) =>
      page.locator(`.compact-tab[data-compact-pane="${pane}"]`);
    await tab("details").tap();
    await expect(page.locator(".workspace > .side-panel")).toBeVisible();
    await expect(page.locator(PLOT)).toBeHidden();

    await tab("objects").tap();
    const tree = page.locator(".workspace > aside.panel");
    await expect(tree).toBeVisible();
    await tree.getByText("Spectrum (paracetamol)").tap();
    await expect(page.locator(".workspace")).toHaveAttribute(
      "data-compact-pane",
      "plot",
    );
    await expect(page.locator(PLOT)).toBeVisible();
  });

  test("runs a processing from the menu drawer", async () => {
    const drawer = page.locator("#menubar-drawer");
    await page.getByRole("button", { name: "Open menu" }).tap();
    await expect(drawer).toBeVisible();
    await drawer.getByRole("menuitem", { name: "Processing" }).tap();
    await drawer.getByRole("menuitem", { name: /^Fourier analysis/ }).tap();
    await drawer.getByRole("menuitem", { name: "FFT", exact: true }).tap();
    await expect(drawer).toBeHidden();
    const dialog = page.locator(".overlay > .card").last();
    await dialog.getByRole("button", { name: "OK" }).tap();
    await expect.poll(() => signalCount(page), { timeout: 60_000 }).toBe(2);
    await expect(page.locator(".workspace")).toHaveAttribute(
      "data-compact-pane",
      "plot",
    );
  });

  test("fits a processing dialog to the screen", async () => {
    const drawer = page.locator("#menubar-drawer");
    await page.getByRole("button", { name: "Open menu" }).tap();
    await drawer.getByRole("menuitem", { name: "Processing" }).tap();
    await drawer.getByRole("menuitem", { name: /^Noise reduction/ }).tap();
    await drawer.getByRole("menuitem", { name: /^Moving average/ }).tap();

    const dialog = page.locator(".overlay > .card").last();
    await expect(dialog).toBeVisible();
    const box = (await dialog.boundingBox())!;
    const viewport = page.viewportSize()!;
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(viewport.width);
    // Smaller fields make iOS zoom the page when they get the focus.
    const field = dialog.locator("input:not([type=checkbox])").first();
    await expect(field).toHaveCSS("font-size", "16px");

    await dialog.getByRole("button", { name: "OK" }).tap();
    await expect.poll(() => signalCount(page), { timeout: 60_000 }).toBe(3);
  });

  test("runs no Python for macros and notebooks", async () => {
    const pythonWorkers = page
      .workers()
      .map((worker) => worker.url())
      .filter((url) => /macroWorker|notebookWorker/.test(url));
    expect(pythonWorkers).toEqual([]);
  });

  test("zooms the plot with a pinch", async ({ browserName }) => {
    test.skip(
      browserName !== "chromium",
      "Touch gestures are simulated with the Chrome DevTools Protocol",
    );
    // The previous test added a result: pinch its plot, not the one it
    // replaces.
    await expect(page.locator(PLOT)).toContainText("moving_average");
    const before = await plotRanges(page);
    await pinchOut(page);
    await expect
      .poll(async () => span(before.x) / span((await plotRanges(page)).x))
      .toBeGreaterThan(1.5);
  });

  test("follows rotations and keeps the desktop layout on large screens", async () => {
    const html = page.locator("html");
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(html).toHaveAttribute("data-layout", "compact");
    await expect(page.locator(PLOT)).toBeVisible();

    await page.setViewportSize({ width: 1280, height: 800 });
    await expect(html).toHaveAttribute("data-layout", "desktop");
    await expect(page.locator(".workspace > aside.panel")).toBeVisible();
    await expect(page.locator(".workspace > .side-panel")).toBeVisible();
    await expect(page.locator(".compact-tab-bar")).toHaveCount(0);
  });

  test("lets the user choose the layout in View → Layout", async () => {
    // Still 1280 x 800 (previous test): the desktop layout of a large tablet.
    const html = page.locator("html");
    const menubar = page.getByRole("menubar");
    const chooseLayout = async (name: string) => {
      await menubar.getByRole("menuitem", { name: "View" }).tap();
      await menubar.getByRole("menuitem", { name: /^Layout/ }).tap();
      await menubar.getByRole("menuitemradio", { name }).tap();
    };
    await chooseLayout("Compact");
    await expect(html).toHaveAttribute("data-layout", "compact");
    expect(
      await page.evaluate(() => localStorage.getItem("datalab-web:layout")),
    ).toBe("compact");

    await page.getByRole("button", { name: "Open menu" }).tap();
    await chooseLayout("Desktop");
    await expect(html).toHaveAttribute("data-layout", "desktop");
    // Not saved: on a phone, the desktop menus would be out of reach to
    // undo it after a reload.
    expect(
      await page.evaluate(() => localStorage.getItem("datalab-web:layout")),
    ).toBeNull();
    await page.setViewportSize({ width: 412, height: 839 });
    await expect(html).toHaveAttribute("data-layout", "desktop");
  });
});

test.describe("compact layout on a phone — images", () => {
  test.describe.configure({ mode: "serial" });
  let context: BrowserContext;
  let page: Page;

  test.beforeAll(async ({ browser }, testInfo) => {
    testInfo.setTimeout(300_000);
    ({ context, page } = await openOnPhone(
      browser,
      testInfo,
      "/?lang=en&preload=demos/ndt.h5",
    ));
  });

  test.afterAll(async () => {
    await context?.close();
  });

  test("shows the image and its tools within the screen", async () => {
    await expect(page.locator(PLOT)).toBeVisible();
    await expect(page.locator(".image-tools-toolbar")).toBeVisible();
    const overflow = await page.evaluate(() => {
      const toolbar = document.querySelector(".image-tools-toolbar")!;
      return {
        toolbar: toolbar.scrollWidth - toolbar.clientWidth,
        page: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    expect(overflow.toolbar).toBeLessThanOrEqual(0);
    expect(overflow.page).toBeLessThanOrEqual(0);
  });

  test("zooms the image with a pinch, keeping square pixels", async ({
    browserName,
  }) => {
    test.skip(
      browserName !== "chromium",
      "Touch gestures are simulated with the Chrome DevTools Protocol",
    );
    const before = await plotRanges(page);
    await pinchOut(page);
    await expect
      .poll(async () => span(before.x) / span((await plotRanges(page)).x))
      .toBeGreaterThan(1.5);
    const after = await plotRanges(page);
    const zoomX = span(before.x) / span(after.x);
    const zoomY = span(before.y) / span(after.y);
    expect(zoomY).toBeCloseTo(zoomX, 1);
  });
});
