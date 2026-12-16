import React from "react";
import { Icon, type Icon as IconType } from "@wikimedia/codex-icons";

type CdxIconProps =
  | {
      icon: IconType;
      label: string;
      decorative?: false;
      className?: string;
    }
  | {
      icon: IconType;
      label?: never;
      decorative: true;
      className?: string;
    };

function resolveIcon(icon: IconType): string {
  if (typeof icon === "string") {
    return icon;
  }
  if ("path" in icon && typeof icon.path === "string") {
    return icon.path;
  }
  if ("langCodeMap" in icon && typeof icon.langCodeMap === "object") {
    const first = Object.values(icon.langCodeMap)[0];
    return typeof first === "string" ? first : "";
  }
  return "";
}

export const CdxIcon: React.FC<CdxIconProps> = (props) => {
  const { icon, className = "" } = props;
  const path = resolveIcon(icon);

  return (
    <span className={`cdx-icon ${className}`.trim()}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="20"
        height="20"
        viewBox="0 0 20 20"
        aria-hidden={props.decorative ? "true" : undefined}
        aria-label={!props.decorative ? props.label : undefined}
        role={!props.decorative ? "img" : undefined}
      >
        <path d={path} />
      </svg>
    </span>
  );
};

export default CdxIcon;
