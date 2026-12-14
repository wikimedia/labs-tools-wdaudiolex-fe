import React from "react";
import { TextInput as CdxTextInput } from "@wikimedia/codex";

interface CdxTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id?: string;
  placeholder?: string;
  disabled?: boolean;
}

export const CdxTextField: React.FC<CdxTextFieldProps> = ({
  label,
  value,
  onChange,
  id,
  placeholder,
  disabled = false,
}) => {
  const inputId = id ?? React.useId();

  return (
    <div className="cdx-text-field">
      <label className="cdx-label" htmlFor={inputId}>
        {label}
      </label>
      <CdxTextInput
        id={inputId}
        value={value}
        placeholder={placeholder}
        disabled={disabled}
        onInput={(event: Event) =>
          onChange((event.target as HTMLInputElement).value)
        }
      />
    </div>
  );
};

export default CdxTextField;
