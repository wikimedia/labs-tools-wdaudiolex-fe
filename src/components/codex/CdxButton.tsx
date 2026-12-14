import React from "react";
import { Button as CdxButtonBase } from "@wikimedia/codex";

export type CdxButtonAction = "primary" | "quiet";

interface CdxButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  action?: CdxButtonAction;
  type?: "button" | "submit" | "reset";
  ariaLabel: string;
}

export const CdxButton: React.FC<CdxButtonProps> = ({
  action = "primary",
  type = "button",
  ariaLabel,
  children,
  ...props
}) => {
  return (
    <CdxButtonBase
      action={action === "primary" ? "progressive" : "default"}
      weight={action === "quiet" ? "quiet" : "primary"}
      type={type}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </CdxButtonBase>
  );
};

export default CdxButton;
