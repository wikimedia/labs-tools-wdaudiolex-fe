import React from "react";
import { CdxSearchInput } from "@wikimedia/codex";

interface CdxSearchProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export const CdxSearch: React.FC<CdxSearchProps> = ({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
}) => {
  return (
    <label className="cdx-search-field">
      <span className="cdx-label">{label}</span>
      <CdxSearchInput
        modelValue={value}
        onUpdate:modelValue={onChange}
        onInput={(event: Event) => onChange((event.target as HTMLInputElement).value)}
        placeholder={placeholder}
        disabled={disabled}
        clearable
      />
    </label>
  );
};

export default CdxSearch;
