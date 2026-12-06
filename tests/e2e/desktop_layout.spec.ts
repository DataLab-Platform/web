import { expect, test } from "@playwright/test";

/**
 * Computers keep the desktop layout, whatever the size of their window and
 * even with a touch screen: the compact layout of phones (see
 * ``src/utils/layout.tsx``) applies to them only when the user chooses it
 * in View → Layout. The layout is set before Python starts, so these tests
 * do not wait for it.
 */
test.describe("computers keep the desktop layout", () => {
  // A small window of a touch-screen computer without mouse (e.g. a Windows
  // tablet): its primary pointer is a finger, like a phone's.
  test.use({ viewport: { width: 800, height: 450 }, hasTouch: true });

  test("in a small window, with a touch screen", async ({ page }) => {
    await page.goto("/");
    expect(
      await page.evaluate(() => matchMedia("(pointer: coarse)").matches),
    ).toBe(true);
    await expect(page.locator("html")).toHaveAttribute(
      "data-layout",
      "desktop",
    );
    await expect(page.locator(".menubar-nav")).toBeVisible();
    await expect(page.locator(".menubar-drawer-toggle")).toHaveCount(0);
    await expect(page.locator(".compact-tab-bar")).toHaveCount(0);
    await expect(page.locator('meta[name="viewport"]')).toHaveAttribute(
      "content",
      "width=device-width, initial-scale=1.0",
    );
  });

  test("unless the user chooses the compact layout", async ({ page }) => {
    const html = page.locator("html");
    await page.goto("/");
    const menubar = page.getByRole("menubar");
    await menubar.getByRole("menuitem", { name: "View" }).click();
    await menubar.getByRole("menuitem", { name: /^Layout/ }).click();
    await menubar.getByRole("menuitemradio", { name: "Compact" }).click();
    await expect(html).toHaveAttribute("data-layout", "compact");

    // The choice is saved.
    await page.reload();
    await expect(html).toHaveAttribute("data-layout", "compact");

    // Back to Automatic, from the menu drawer of the compact layout.
    await page.getByRole("button", { name: "Open menu" }).click();
    await menubar.getByRole("menuitem", { name: "View" }).click();
    await menubar.getByRole("menuitem", { name: /^Layout/ }).click();
    await menubar.getByRole("menuitemradio", { name: "Automatic" }).click();
    await expect(html).toHaveAttribute("data-layout", "desktop");
    await page.reload();
    await expect(html).toHaveAttribute("data-layout", "desktop");
  });
});
