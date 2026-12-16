import React from "react";
import { type Icon as CxIcon, type Icon as CxIconType } from "@wikimedia/codex-icons";

type CdxIconProps =
  | {
      icon: CxIcon;
      label: string;
      decorative?: false;
      className?: string;
    }
  | {
      icon: CxIconType;
      label?: never;
      decorative: true;
      className?: string;
    };

function resolveIcon(icon: CxIcon): { html?: string; path?: string } {
  if (typeof icon === "string") {
    return { html: icon };
  }
  if ("path" in icon && typeof icon.path === "string") {
    return { path: icon.path };
  }
  if ("langCodeMap" in icon) {
    const chosen = icon.langCodeMap[Object.keys(icon.langCodeMap)[0] ?? ""] ?? icon.default;
    return resolveIcon(chosen);
  }
  if ("ltr" in icon) {
    return resolveIcon(icon.ltr);
  }
  return {};
}

export const CdxIcon: React.FC<CdxIconProps> = (props) => {
  const { icon, className = "" } = props;
  const content = resolveIcon(icon);

  return (
    <span className={`cdx-icon ${className}`.trim()}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        fill="currentColor"
        aria-hidden={props.decorative ? "true" : undefined}
        aria-label={!props.decorative ? props.label : undefined}
        role={!props.decorative ? "img" : undefined}
      >
        {content.html ? (
          <g dangerouslySetInnerHTML={{ __html: content.html }} />
        ) : (
          <path d={content.path ?? ""} />
        )}
      </svg>
    </span>
  );
};

export default CdxIcon;
