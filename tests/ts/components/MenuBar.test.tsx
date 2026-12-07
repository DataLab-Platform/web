import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuBar } from "../../../src/components/MenuBar";
import type { ActionDescriptor, ActionState } from "../../../src/actions/types";
import { LayoutModeProvider } from "../../../src/utils/layout";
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

describe("MenuBar — compact layout", () => {
  afterEach(() => {
    document.documentElement.removeAttribute("data-layout");
  });

  function action(id: string, menuPath: string): ActionDescriptor {
    return {
      id,
      label: menuPath.split("/").pop() ?? id,
      menuPath,
      enabled: () => true,
      run: vi.fn(),
    };
  }

  function renderCompactMenu(actions: ActionDescriptor[]) {
    render(
      <ThemeProvider>
        <LayoutModeProvider mode="compact">
          <MenuBar
            status="Ready"
            statusKind="ready"
            state={state}
            actions={actions}
          />
        </LayoutModeProvider>
      </ThemeProvider>,
    );
    return screen.getByRole("menubar");
  }

  it("shows the menus in a drawer that closes once an action runs", () => {
    const fft = action("processing.fft", "Processing/Fourier analysis/FFT");
    const drawer = renderCompactMenu([fft]);
    expect(drawer).not.toHaveClass("open");

    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    expect(drawer).toHaveClass("open");
    fireEvent.click(screen.getByRole("menuitem", { name: "Processing" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /Fourier analysis/ }));
    fireEvent.click(screen.getByRole("menuitem", { name: "FFT" }));
    expect(fft.run).toHaveBeenCalledOnce();
    expect(drawer).not.toHaveClass("open");
  });

  it("opens the drawer on a menu opened from elsewhere", () => {
    const drawer = renderCompactMenu([action("create.sine", "Create/Sine")]);
    // As the Welcome page does for its "Create…" entry.
    const create = document.querySelector<HTMLElement>(
      '[data-menu-top="Create"]',
    );
    fireEvent.click(create!);
    expect(drawer).toHaveClass("open");
    expect(create).toHaveAttribute("aria-expanded", "true");
  });

  it("leaves out the actions of the features it does not show", () => {
    renderCompactMenu([
      action("help.tour", "Help/Take the guided tour"),
      action("help.userguide", "Help/User guide"),
    ]);
    fireEvent.click(screen.getByRole("button", { name: "Open menu" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Help" }));
    expect(screen.getByRole("menuitem", { name: "User guide" })).toBeVisible();
    expect(
      screen.queryByRole("menuitem", { name: "Take the guided tour" }),
    ).toBeNull();
  });
});
