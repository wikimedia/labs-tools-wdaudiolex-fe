import React from "react";

interface CdxTextFieldProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  id?: string;
  placeholder?: string;
  disabled?: boolean;
}

// @wikimedia/codex ships Vue components, which React cannot render,
// so use the CSS-only Codex text input markup.
export const CdxTextField: React.FC<CdxTextFieldProps> = ({
  label,
  value,
  onChange,
  id,
  placeholder,
  disabled = false,
}) => {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const labelClass = disabled ? "cdx-label cdx-label--disabled" : "cdx-label";

  return (
    <div className="cdx-field">
      <div className={labelClass}>
        <label className="cdx-label__label" htmlFor={inputId}>
          <span className="cdx-label__label__text">{label}</span>
        </label>
      </div>
      <div className="cdx-text-input">
        <input
          id={inputId}
          className="cdx-text-input__input"
          type="text"
          value={value}
          placeholder={placeholder}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      </div>
    </div>
  );
};

export default CdxTextField;
