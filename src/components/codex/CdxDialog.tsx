import React, { useEffect } from "react";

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
    <div className="cdx-dialog" role="dialog" aria-modal="true" open={open} onClickOutside={onClose}>
      <div className="cdx-dialog__header">
        <h2 className="cdx-dialog__title">{title}</h2>
        <button className="cdx-dialog__close" aria-label="Close" onClick={onClose} />
      </div>
      <div className="cdx-dialog__body">{children}</div>
      <div className="cdx-dialog__footer">
        <button className="cdx-button cdx-button--action-progressive" onClick={primaryAction.onClick}>{primaryAction.label}</button>
        <button className="cdx-button cdx-button--weight-quiet" onClick={defaultAction.onClick}>{defaultAction.label}</button>
      </div>
    </div>
  );
};