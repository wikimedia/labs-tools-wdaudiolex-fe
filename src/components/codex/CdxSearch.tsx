import React from "react";

interface CdxSearchProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

// @wikimedia/codex ships Vue components, which React cannot render,
// so use the CSS-only Codex search input markup.
export const CdxSearch: React.FC<CdxSearchProps> = ({
  label,
  value,
  onChange,
  placeholder,
  disabled = false,
}) => {
  const inputId = React.useId();
  const labelClass = disabled ? "cdx-label cdx-label--disabled" : "cdx-label";

  return (
    <div className="cdx-field">
      <div className={labelClass}>
        <label className="cdx-label__label" htmlFor={inputId}>
          <span className="cdx-label__label__text">{label}</span>
        </label>
      </div>
      <div className="cdx-search-input">
        <div className="cdx-text-input cdx-text-input--has-start-icon">
          <input
            id={inputId}
            className="cdx-text-input__input"
            type="search"
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            onChange={(event) => onChange(event.target.value)}
          />
          <span className="cdx-text-input__icon cdx-text-input__start-icon" />
        </div>
      </div>
    </div>
  );
};

export default CdxSearch;
