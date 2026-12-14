import React from "react";
import { Select as CdxSelectBase } from "@wikimedia/codex";

export interface CdxSelectOption {
  value: string;
  label: string;
}

interface CdxSelectProps {
  label: string;
  options: CdxSelectOption[];
  value: string;
  onChange: (value: string) => void;
  id?: string;
  disabled?: boolean;
}

export const CdxSelect: React.FC<CdxSelectProps> = ({
  label,
  options,
  value,
  onChange,
  id,
  disabled = false,
}) => {
  const selectId = id ?? React.useId();

  return (
    <div className="cdx-select-field">
      <label className="cdx-label" htmlFor={selectId}>
        {label}
      </label>
      <CdxSelectBase
        id={selectId}
        selected={value}
        menuItems={options}
        disabled={disabled}
        onSelectionChange={(selection: string | number | null) =>
          onChange(selection == null ? "" : String(selection))
        }
      />
    </div>
  );
};

export default CdxSelect;
