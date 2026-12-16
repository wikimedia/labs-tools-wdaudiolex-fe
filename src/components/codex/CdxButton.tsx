import React from "react";
import { Link, type LinkProps } from "react-router-dom";
import type { Icon } from "@wikimedia/codex-icons";
import { CdxIcon } from "./CdxIcon";

export type CdxButtonAction = "primary" | "quiet";

type SharedProps = {
  action?: CdxButtonAction;
  ariaLabel: string;
  startIcon?: Icon;
  className?: string;
  children?: React.ReactNode;
  "aria-current"?: "page";
};

type AsButton = SharedProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "type" | "aria-label" | "children" | "className"
  > & {
    component?: undefined;
    to?: undefined;
    type?: "button" | "submit" | "reset";
  };

type AsLink = SharedProps & {
  component: typeof Link;
  to: LinkProps["to"];
};

export type CdxButtonProps = AsButton | AsLink;

function buttonClasses(action: CdxButtonAction, className: string | undefined): string {
  const variant =
    action === "quiet"
      ? "cdx-button cdx-button--weight-quiet"
      : "cdx-button cdx-button--action-progressive cdx-button--weight-primary";
  return className ? `${variant} ${className}` : variant;
}

const ownedKeys = new Set([
  "action",
  "ariaLabel",
  "startIcon",
  "className",
  "children",
  "component",
  "to",
  "type",
  "aria-current",
]);

function buttonAttributes(
  props: AsButton,
): React.ButtonHTMLAttributes<HTMLButtonElement> {
  const attributes: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(props)) {
    if (!ownedKeys.has(key) && value !== undefined) {
      attributes[key] = value;
    }
  }
  return attributes;
}

export const CdxButton: React.FC<CdxButtonProps> = (props) => {
  const action = props.action ?? "primary";
  const classes = buttonClasses(action, props.className);
  const content = (
    <>
      {props.startIcon ? <CdxIcon icon={props.startIcon} decorative /> : null}
      {props.children}
    </>
  );

  if (props.component) {
    const Component = props.component;
    return (
      <Component
        className={classes}
        to={props.to}
        aria-label={props.ariaLabel}
        aria-current={props["aria-current"]}
      >
        {content}
      </Component>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      className={classes}
      aria-label={props.ariaLabel}
      {...buttonAttributes(props)}
    >
      {content}
    </button>
  );
};

export default CdxButton;
