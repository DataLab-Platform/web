import { useState, type ReactElement } from "react";
import { t } from "../i18n/translate";

/**
 * Notice shown when DataLab-Web is not served from a secure context.
 *
 * Over plain HTTP on an address other than ``localhost`` (e.g. a build
 * opened from a phone on the local network), browsers withhold the APIs
 * reserved to secure contexts. DataLab-Web still starts, but disables the
 * features relying on them: this dismissable banner says which ones, and
 * how to enable them.
 */

export const INSECURE_CONTEXT_DOC_URL =
  "https://github.com/DataLab-Platform/web/blob/main/doc/troubleshooting.md#opening-datalab-web-from-another-device-of-the-local-network";

/** Whether the page runs outside a secure context. */
export function isInsecureContext(): boolean {
  return globalThis.isSecureContext === false;
}

export function InsecureContextBanner(): ReactElement | null {
  const [visible, setVisible] = useState(isInsecureContext);
  if (!visible) return null;
  return (
    <div
      className="recovery-banner"
      role="status"
      data-testid="insecure-context-banner"
    >
      <div className="recovery-banner-message">
        <strong>{t("This page is not served over HTTPS.")}</strong>{" "}
        {t(
          "Storing data on disk, installing plugin wheels and saving the AI assistant API key are disabled. Open DataLab-Web over HTTPS, or at localhost, to enable them.",
        )}{" "}
        <a
          href={INSECURE_CONTEXT_DOC_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          {t("Learn more")}
        </a>
      </div>
      <div className="recovery-banner-actions">
        <button
          type="button"
          className="recovery-banner-dismiss"
          onClick={() => setVisible(false)}
          aria-label={t("Dismiss HTTPS notice")}
        >
          {t("Dismiss")}
        </button>
      </div>
    </div>
  );
}
