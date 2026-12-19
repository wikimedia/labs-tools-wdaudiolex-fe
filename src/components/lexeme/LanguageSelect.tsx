import React from "react";

import type { Language } from "../../services/types";

interface LanguageSelectProps {
  languages: Language[];
  value: Language | null;
  loading: boolean;
  disabled?: boolean;
  onChange: (language: Language | null) => void;
}

export function languageKey(language: Language): string {
  return language.qid || language.iso3 || language.iso || language.label;
}

export function languageCode(language: Language): string {
  return language.iso3 || language.iso || language.qid || "";
}

function languageLabel(language: Language): string {
  const codes = [language.iso, language.iso3, language.qid].filter(
    (code): code is string => Boolean(code),
  );
  return codes.length > 0 ? `${language.label} (${codes.join(" · ")})` : language.label;
}

const LanguageSelect: React.FC<LanguageSelectProps> = ({
  languages,
  value,
  loading,
  disabled = false,
  onChange,
}) => {
  const selectId = React.useId();
  const [filter, setFilter] = React.useState("");
  const selectedKey = value ? languageKey(value) : "";

  const filteredLanguages = languages.filter(lang =>
    languageLabel(lang).toLowerCase().includes(filter.toLowerCase())
  );

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const nextKey = event.target.value;
    if (!nextKey) {
      onChange(null);
      return;
    }
    const nextLanguage = languages.find((language) => languageKey(language) === nextKey);
    onChange(nextLanguage ?? null);
  };

  const handleFilter = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFilter(event.target.value);
  };

  return (
    <div className="cdx-field wdaudiolex-language-select">
      <div className="cdx-label">
        <label className="cdx-label__label" htmlFor={selectId}>
          <span className="cdx-label__label__text">Language</span>
        </label>
        <input
          className="cdx-input"
          placeholder="Search language…"
          value={filter}
          onChange={handleFilter}
          style={{ width: "100%" }}
          aria-label="Search language"
        />
      </div>
      <select
        id={selectId}
        className="cdx-select"
        value={filteredLanguages.length > 0 ? languageKey(
          languages.find((l) => languageLabel(l).toLowerCase().includes(filter.toLowerCase())) ?? value
        ) : selectedKey}
        onChange={handleChange}
        disabled={disabled || loading}
        style={{ width: "100%" }}
      >
        <option value="">{loading ? "Loading languages…" : "Select a language"}</option>
        {filteredLanguages.map((language) => (
          <option key={languageKey(language)} value={languageKey(language)}>
            {languageLabel(language)}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelect;
