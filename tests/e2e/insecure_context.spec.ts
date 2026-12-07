/**
 * Start outside a secure context (issue #151).
 *
 * Over plain HTTP on an address other than ``localhost``, browsers expose
 * neither ``crypto.subtle`` nor ``crypto.randomUUID``, both in the page and
 * in the runtime worker. Chromium resolves ``datalab-web.test`` to the local
 * development server, so that the application runs in a real insecure
 * context: an init script would not reach the runtime worker.
 */
import { test, expect } from "@playwright/test";

import { waitForRuntimeReady } from "./fixtures";

const INSECURE_ORIGIN = "http://datalab-web.test:5173";

test.use({
  baseURL: INSECURE_ORIGIN,
  launchOptions: {
    args: ["--host-resolver-rules=MAP datalab-web.test localhost"],
  },
});

test("starts over plain HTTP outside localhost, with a notice", async ({
  page,
}) => {
  await page.goto("/");
  expect(await page.evaluate(() => window.isSecureContext)).toBe(false);
  await waitForRuntimeReady(page);

  const banner = page.getByTestId("insecure-context-banner");
  await expect(banner).toContainText("This page is not served over HTTPS.");
  await expect(banner).toContainText(
    "Do not enter API keys or registry tokens here",
  );

  await page.getByRole("menuitem", { name: "View" }).first().click();
  await page.getByRole("menuitem", { name: /Show AI Assistant/ }).click();
  await page.getByRole("button", { name: "Settings" }).click();
  await expect(page.getByTestId("insecure-api-key-warning")).toBeVisible();
  await page.getByRole("button", { name: "Cancel" }).click();
  await page
    .getByTestId("ai-assistant-panel")
    .getByRole("button", { name: "Hide AI Assistant" })
    .click();

  await banner.getByRole("button", { name: "Dismiss HTTPS notice" }).click();
  await expect(banner).toBeHidden();

  await page.getByRole("menuitem", { name: "File" }).first().click();
  await page.getByRole("menuitem", { name: /Workspace capsule/ }).click();
  const capsuleDialog = page.getByTestId("capsule-dialog");
  await expect(capsuleDialog).toBeVisible();
  if (
    (await capsuleDialog
      .getByText("Capsules need DataLab-Capsule, which is not installed.")
      .count()) === 0
  ) {
    await capsuleDialog.getByRole("tab", { name: "Registry" }).click();
    await expect(
      page.getByTestId("insecure-registry-token-warning"),
    ).toBeVisible();
  }
});
