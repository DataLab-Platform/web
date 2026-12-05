import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { MenuBar } from "../../../src/components/MenuBar";
import type { ActionDescriptor, ActionState } from "../../../src/actions/types";
import { ThemeProvider } from "../../../src/utils/theme";

const state: ActionState = {
  status: "ready",
  busy: false,
  selectedIds: [],
  currentId: null,
  hasObjects: false,
  selectedGroupCount: 0,
  hasMacros: false,
  hasNotebooks: false,
  hasMetadataClipboard: false,
  selectionHasRoi: false,
};

function renderMenu(action: ActionDescriptor, actionState = state) {
  render(
    <ThemeProvider>
      <MenuBar
        status="Ready"
        statusKind="ready"
        state={actionState}
        actions={[action]}
      />
    </ThemeProvider>,
  );
}

describe("MenuBar", () => {
  it("executes an enabled top-level leaf action", () => {
    const run = vi.fn();
    renderMenu({
      id: "applications",
      label: "Applications…",
      menuPath: "Applications",
      iconUrl: "data:image/svg+xml,applications",
      enabled: () => true,
      run,
    });

    const action = screen.getByRole("menuitem", { name: "Applications…" });
    expect(action).toHaveAttribute("title", "Applications…");
    expect(action).not.toHaveTextContent("Applications…");
    expect(action.querySelector("img")).toHaveAttribute(
      "src",
      "data:image/svg+xml,applications",
    );
    fireEvent.click(action);
    expect(run).toHaveBeenCalledOnce();
  });

  it("does not execute a disabled top-level leaf action", () => {
    const run = vi.fn();
    renderMenu({
      id: "applications",
      label: "Applications…",
      menuPath: "Applications",
      iconUrl: "data:image/svg+xml,applications",
      enabled: () => false,
      run,
    });

    const action = screen.getByRole("menuitem", { name: "Applications…" });
    expect(action).toBeDisabled();
    fireEvent.click(action);
    expect(run).not.toHaveBeenCalled();
  });

  it("keeps the menu open when a submenu entry is clicked", () => {
    const run = vi.fn();
    renderMenu({
      id: "processing.fft",
      label: "FFT",
      menuPath: "Processing/Fourier analysis/FFT",
      enabled: () => true,
      run,
    });

    fireEvent.click(screen.getByRole("menuitem", { name: "Processing" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Fourier analysis/ }));
    // The click used to reach the "Processing" item, which closed the menu.
    fireEvent.click(screen.getByRole("menuitem", { name: "FFT" }));
    expect(run).toHaveBeenCalledOnce();
  });
});
