import React, { useEffect } from "react";
import { CdxDialog as CdxDialogBase } from "@wikimedia/codex";

interface CdxDialogAction {
  label: string;
  actionType?: "progressive" | "destructive" | "default";
  onClick: () => void;
  disabled?: boolean;
}

interface CdxDialogProps {
  open: boolean;
  title: string;
  onClose: () => void;
  primaryAction: CdxDialogAction;
  defaultAction: CdxDialogAction;
  children: React.ReactNode;
}

export const CdxDialog: React.FC<CdxDialogProps> = ({
  open,
  title,
  onClose,
  primaryAction,
  defaultAction,
  children,
}) => {
  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  return (
    <CdxDialogBase
      open={open}
      title={title}
      useCloseButton
      closeButtonLabel="Close"
      onUpdate:open={(isOpen: boolean) => {
        if (!isOpen) onClose();
      }}
      primaryAction={{
        label: primaryAction.label,
        actionType: primaryAction.actionType ?? "progressive",
        disabled: primaryAction.disabled,
      }}
      defaultAction={{
        label: defaultAction.label,
        disabled: defaultAction.disabled,
      }}
      onPrimary={primaryAction.onClick}
      onDefault={defaultAction.onClick}
    >
      {children}
    </CdxDialogBase>
  );
};

export default CdxDialog;
