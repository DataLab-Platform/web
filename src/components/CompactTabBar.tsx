import type { ReactElement } from "react";

import { getRootIconUrl } from "../assets/rootIcons";
import { t } from "../i18n/translate";

/** Panel shown in the compact layout. */
export type CompactPane = "objects" | "plot" | "details";

export interface CompactTabBarProps {
  active: CompactPane;
  onChange: (pane: CompactPane) => void;
  /** Object kind browsed by the object tree (sets the Objects icon). */
  treeKind: "signal" | "image";
}

const PLOT_ICON = getRootIconUrl("visualization.svg");
const PROPERTIES_ICON = getRootIconUrl("properties.svg");
const SIGNAL_ICON = getRootIconUrl("signal.svg");
const IMAGE_ICON = getRootIconUrl("image.svg");

/**
 * Bottom tab bar of the compact layout (phones, tablets in portrait),
 * which shows one panel at a time: the object tree, the plot or the
 * object panel (properties, processing, provenance, results).
 */
export function CompactTabBar({
  active,
  onChange,
  treeKind,
}: CompactTabBarProps): ReactElement {
  const tabs: Array<{ pane: CompactPane; label: string; icon?: string }> = [
    {
      pane: "objects",
      label: t("Objects"),
      icon: treeKind === "image" ? IMAGE_ICON : SIGNAL_ICON,
    },
    { pane: "plot", label: t("Plot"), icon: PLOT_ICON },
    { pane: "details", label: t("Properties"), icon: PROPERTIES_ICON },
  ];
  return (
    <nav className="compact-tab-bar" aria-label={t("Views")}>
      <div role="tablist" className="compact-tab-bar-tabs">
        {tabs.map(({ pane, label, icon }) => (
          <button
            key={pane}
            type="button"
            role="tab"
            aria-selected={active === pane}
            data-compact-pane={pane}
            className={`compact-tab${active === pane ? " active" : ""}`}
            onClick={() => onChange(pane)}
          >
            {icon && <img src={icon} alt="" className="compact-tab-icon" />}
            <span className="compact-tab-label">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
