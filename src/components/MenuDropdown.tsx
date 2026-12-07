import { Fragment, useRef, useState } from "react";
import type { ActionState, MenuNode } from "../actions/types";

interface MenuDropdownProps {
  nodes: MenuNode[];
  state: ActionState;
  onClose: () => void;
  /** Open submenus when the mouse hovers them (default). The menus of the
   *  compact layout unfold as an accordion, on click or tap only. */
  openOnHover?: boolean;
}

/**
 * Recursive submenu rendering shared by the menu bar and the
 * object-tree context menu.
 *
 * The component is purely presentational: it walks ``nodes`` and
 * delegates ``run()``/``enabled()`` decisions to each leaf
 * ``ActionDescriptor``.
 *
 * Submenus open when the mouse (or a pen) hovers them, and on click or tap.
 * Touch screens emulate a hover just before the click of a tap: hovering
 * is therefore ignored for a finger, so that a tap opens a submenu (and a
 * second tap closes it) instead of opening and closing it at once.
 */
export function MenuDropdown({
  nodes,
  state,
  onClose,
  openOnHover = true,
}: MenuDropdownProps) {
  const [openChild, setOpenChild] = useState<string | null>(null);
  const lastPointerType = useRef<string | null>(null);
  const hovers = (pointerType: string | null) =>
    openOnHover && (pointerType === "mouse" || pointerType === "pen");
  return (
    // Clicks inside the menu (separators, margins) must not reach the menu
    // bar item hosting it, which would close the menu.
    <ul
      className="menu-dropdown"
      role="menu"
      onClick={(event) => event.stopPropagation()}
    >
      {nodes.map((node, idx) => {
        const sep =
          (node.action?.beginGroup || node.beginGroup) && idx > 0 ? (
            <li
              key={node.path + ":sep"}
              className="menu-separator"
              role="separator"
              aria-hidden="true"
            />
          ) : null;
        if (node.children && node.children.length > 0) {
          const isOpen = openChild === node.path;
          return (
            <Fragment key={node.path}>
              {sep}
              <li
                className="menu-item menu-item-submenu"
                role="menuitem"
                aria-haspopup="true"
                aria-expanded={isOpen}
                onPointerEnter={(event) => {
                  if (hovers(event.pointerType)) setOpenChild(node.path);
                }}
                onPointerLeave={(event) => {
                  if (!hovers(event.pointerType)) return;
                  setOpenChild((c) => (c === node.path ? null : c));
                }}
                onPointerDown={(event) => {
                  lastPointerType.current = event.pointerType;
                }}
                onClick={(event) => {
                  // The submenu is nested in its parent item: a click must
                  // not reach the parent, which would close the whole menu.
                  event.stopPropagation();
                  const byHover = hovers(lastPointerType.current);
                  lastPointerType.current = null;
                  // A mouse or a pen already opened it by hovering: keep it
                  // open.
                  setOpenChild((c) =>
                    byHover || c !== node.path ? node.path : null,
                  );
                }}
              >
                <span className="menu-icon-slot" aria-hidden="true">
                  {node.iconUrl && (
                    <img src={node.iconUrl} alt="" className="menu-icon-img" />
                  )}
                </span>
                <span className="menu-label">{node.displayLabel}</span>
                <span className="menu-arrow">›</span>
                {isOpen && (
                  <MenuDropdown
                    nodes={node.children}
                    state={state}
                    onClose={onClose}
                    openOnHover={openOnHover}
                  />
                )}
              </li>
            </Fragment>
          );
        }
        const action = node.action!;
        const enabled = action.enabled(state);
        const itemRole =
          action.checkable === "radio"
            ? "menuitemradio"
            : action.checkable === "checkbox"
              ? "menuitemcheckbox"
              : "menuitem";
        return (
          <Fragment key={action.id}>
            {sep}
            <li
              className={
                "menu-item menu-item-leaf" + (enabled ? "" : " disabled")
              }
              role={itemRole}
              data-action-id={action.id}
              aria-checked={
                action.checkable ? (action.checked ?? false) : undefined
              }
              aria-disabled={!enabled}
              onClick={(event) => {
                event.stopPropagation();
                if (!enabled) return;
                onClose();
                void action.run();
              }}
              title={action.menuPath}
            >
              <span className="menu-icon-slot" aria-hidden="true">
                {action.checkable ? (
                  <span className="menu-checkmark">
                    {action.checked ? "●" : ""}
                  </span>
                ) : action.iconUrl ? (
                  <img src={action.iconUrl} alt="" className="menu-icon-img" />
                ) : null}
              </span>
              <span className="menu-label">{node.displayLabel}</span>
            </li>
          </Fragment>
        );
      })}
    </ul>
  );
}
