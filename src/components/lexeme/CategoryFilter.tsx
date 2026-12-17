import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  FormControlLabel,
  Radio,
  RadioGroup,
  TextField,
} from "@mui/material";

export interface CategoryFilterProps {
  onCategoryChange: (category: string | null) => void;
  disabled?: boolean;
}

type FilterMode = "all" | "custom";

const CategoryFilter: React.FC<CategoryFilterProps> = ({
  onCategoryChange,
  disabled = false,
}) => {
  const [mode, setMode] = useState<FilterMode>("all");
  const [categoryTitle, setCategoryTitle] = useState<string>("");

  const handleModeChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextMode = event.target.value as FilterMode;
    setMode(nextMode);

    if (nextMode === "all") {
      onCategoryChange(null);
    } else if (categoryTitle.trim()) {
      onCategoryChange(categoryTitle.trim());
    }
  };

  const handleApply = () => {
    const trimmed = categoryTitle.trim();
    if (!trimmed) {
      setMode("all");
      onCategoryChange(null);
      return;
    }
    setMode("custom");
    onCategoryChange(trimmed);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleApply();
    }
  };

  return (
    <FormControl component="fieldset" disabled={disabled} fullWidth>
      <RadioGroup
        row
        aria-label="Commons category filter"
        value={mode}
        onChange={handleModeChange}
      >
        <FormControlLabel value="all" control={<Radio />} label="All" />
        <FormControlLabel
          value="custom"
          control={<Radio />}
          label="Commons category"
        />
      </RadioGroup>

      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
        <TextField
          label="Commons category title"
          placeholder="Category:Lingua Libre pronunciation-eng"
          size="small"
          fullWidth
          value={categoryTitle}
          disabled={disabled || mode === "all"}
          onChange={(e) => setCategoryTitle(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <Button
          variant="outlined"
          disabled={disabled || mode === "all"}
          onClick={handleApply}
        >
          Apply
        </Button>
      </Box>
    </FormControl>
  );
};

export default CategoryFilter;
