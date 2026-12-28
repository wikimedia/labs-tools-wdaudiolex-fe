import React from "react";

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

// @wikimedia/codex ships Vue components, which React cannot render,
// so use the CSS-only Codex select markup.
export const CdxSelect: React.FC<CdxSelectProps> = ({
  label,
  options,
  value,
  onChange,
  id,
  disabled = false,
}) => {
  const generatedId = React.useId();
  const selectId = id ?? generatedId;
  const labelClass = disabled ? "cdx-label cdx-label--disabled" : "cdx-label";
  const hasValue = options.some((option) => option.value === value);

  return (
    <div className="cdx-field">
      <div className={labelClass}>
        <label className="cdx-label__label" htmlFor={selectId}>
          <span className="cdx-label__label__text">{label}</span>
        </label>
      </div>
      <select
        id={selectId}
        className="cdx-select"
        value={value}
        disabled={disabled}
        onChange={(event) => onChange(event.target.value)}
      >
        {hasValue ? null : <option value="">Choose an option</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CdxSelect;
