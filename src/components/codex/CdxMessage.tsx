import React from "react";

export type CdxMessageType = "notice" | "error";

interface CdxMessageProps {
  type: CdxMessageType;
  message: string;
}

// @wikimedia/codex ships Vue components, which React cannot render,
// so use the CSS-only Codex message markup.
export const CdxMessage: React.FC<CdxMessageProps> = ({ type, message }) => {
  const typeClass = type === "error" ? " cdx-message--error" : "";

  return (
    <div
      className={`cdx-message cdx-message--inline${typeClass}`}
      role={type === "error" ? "alert" : undefined}
    >
      <span className="cdx-message__icon" />
      <div className="cdx-message__content">{message}</div>
    </div>
  );
};

export default CdxMessage;
