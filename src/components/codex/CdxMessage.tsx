import React from "react";
import { Message as CdxMessageBase } from "@wikimedia/codex";

export type CdxMessageType = "notice" | "error";

interface CdxMessageProps {
  type: CdxMessageType;
  message: string;
}

export const CdxMessage: React.FC<CdxMessageProps> = ({ type, message }) => {
  return (
    <CdxMessageBase type={type} inline>
      <span role={type === "error" ? "alert" : undefined}>{message}</span>
    </CdxMessageBase>
  );
};

export default CdxMessage;
