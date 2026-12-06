import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { MenuDropdown } from "../../../src/components/MenuDropdown";
import type { ActionState, MenuNode } from "../../../src/actions/types";

const state: ActionState = {
  status: "ready",
  busy: false,
  selectedIds: ["a", "b"],
  currentId: "a",
  hasObjects: true,
  selectedGroupCount: 0,
  hasMacros: false,
  hasNotebooks: false,
  hasMetadataClipboard: false,
  selectionHasRoi: false,
};

afterEach(cleanup);

describe("MenuDropdown", () => {
  it("renders checked actions with semantic radio state", () => {
    const run = vi.fn();
    const onClose = vi.fn();
    const nodes: MenuNode[] = [
      {
        label: "Vertical",
        displayLabel: "Vertical",
        path: "View/Signal plot layout/Vertical",
        action: {
          id: "view.signal_layout.vertical",
          label: "Vertical",
          menuPath: "View/Signal plot layout/Vertical",
          checkable: "radio",
          checked: true,
          enabled: () => true,
          run,
        },
      },
    ];
    render(<MenuDropdown nodes={nodes} state={state} onClose={onClose} />);

    const item = screen.getByRole("menuitemradio", { name: "Vertical" });
    expect(item.getAttribute("aria-checked")).toBe("true");
    expect(item.textContent).toContain("●");
    fireEvent.click(item);
    expect(onClose).toHaveBeenCalledOnce();
    expect(run).toHaveBeenCalledOnce();
  });

  it("exposes the action id as a stable automation hook", () => {
    const nodes: MenuNode[] = [
      {
        label: "Open…",
        displayLabel: "Ouvrir…",
        path: "File/Open…",
        action: {
          id: "file.open",
          label: "Open…",
          menuPath: "File/Open…",
          enabled: () => true,
          run: vi.fn(),
        },
      },
    ];
    render(<MenuDropdown nodes={nodes} state={state} onClose={vi.fn()} />);

    // Independent of the (translated) label.
    expect(
      screen.getByRole("menuitem", { name: "Ouvrir…" }).dataset.actionId,
    ).toBe("file.open");
  });

  describe("submenus", () => {
    const nodes: MenuNode[] = [
      {
        label: "Fourier analysis",
        displayLabel: "Fourier analysis",
        path: "Processing/Fourier analysis",
        children: [
          {
            label: "FFT",
            displayLabel: "FFT",
            path: "Processing/Fourier analysis/FFT",
            action: {
              id: "processing.fft",
              label: "FFT",
              menuPath: "Processing/Fourier analysis/FFT",
              enabled: () => true,
              run: vi.fn(),
            },
          },
        ],
      },
    ];
    const submenu = () =>
      screen.getByRole("menuitem", { name: /Fourier analysis/ });
    const fft = () => screen.queryByRole("menuitem", { name: "FFT" });

    it("opens a submenu on tap and closes it on a second tap", () => {
      render(<MenuDropdown nodes={nodes} state={state} onClose={vi.fn()} />);

      // A tap emulates a hover just before its click: neither may close
      // the submenu that the tap opens.
      fireEvent.pointerEnter(submenu(), { pointerType: "touch" });
      fireEvent.pointerDown(submenu(), { pointerType: "touch" });
      fireEvent.click(submenu());
      expect(fft()).not.toBeNull();
      expect(submenu()).toHaveAttribute("aria-expanded", "true");

      fireEvent.pointerDown(submenu(), { pointerType: "touch" });
      fireEvent.click(submenu());
      expect(fft()).toBeNull();
    });

    it("keeps a submenu opened by the mouse open when it is clicked", () => {
      render(<MenuDropdown nodes={nodes} state={state} onClose={vi.fn()} />);

      fireEvent.pointerEnter(submenu(), { pointerType: "mouse" });
      expect(fft()).not.toBeNull();
      fireEvent.pointerDown(submenu(), { pointerType: "mouse" });
      fireEvent.click(submenu());
      expect(fft()).not.toBeNull();

      fireEvent.pointerLeave(submenu(), { pointerType: "mouse" });
      expect(fft()).toBeNull();
    });

    it("opens a submenu hovered by a pen, as with a mouse", () => {
      render(<MenuDropdown nodes={nodes} state={state} onClose={vi.fn()} />);

      fireEvent.pointerEnter(submenu(), { pointerType: "pen" });
      expect(fft()).not.toBeNull();
      fireEvent.pointerDown(submenu(), { pointerType: "pen" });
      fireEvent.click(submenu());
      expect(fft()).not.toBeNull();
    });
  });
});
