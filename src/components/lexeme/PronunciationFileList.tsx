import React, { useMemo, useState } from "react";
import { cdxIconClear, cdxIconFunnel } from "@wikimedia/codex-icons";
import { CdxIcon } from "../codex/CdxIcon";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  IconButton,
  InputAdornment,
  Link,
  List,
  ListItemButton,
  ListItemText,
  TextField,
  Typography,
} from "@mui/material";

import type { CommonsFile } from "../../services/types";
import { commonsFileUrl } from "../../utils/urls";
import { displayWord } from "../../utils/words";

interface PronunciationFileListProps {
  files: CommonsFile[];
  loading: boolean;
  error: string | null;
  selectedTitle: string | null;
  onSelect: (file: CommonsFile) => void;
  onRetry?: () => void;
}

function fileKey(file: CommonsFile, index: number): string {
  return file.title || `file-${index}`;
}

function matchesFilter(file: CommonsFile, needle: string): boolean {
  return [displayWord(file.word), file.speaker, file.title]
    .some((value) => (value ?? "").toLowerCase().includes(needle));
}

const PronunciationFileList: React.FC<PronunciationFileListProps> = ({
  files,
  loading,
  error,
  selectedTitle,
  onSelect,
  onRetry,
}) => {
  const [filter, setFilter] = useState("");
  const needle = filter.trim().toLowerCase();
  const visibleFiles = useMemo(
    () => (needle ? files.filter((file) => matchesFilter(file, needle)) : files),
    [files, needle],
  );

  return (
    <Box>
      {loading && (
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1, py: 4 }} role="status">
          <CircularProgress size={22} />
          <Typography variant="body2" sx={{ color: "#72777d" }}>
            Loading pronunciation files…
          </Typography>
        </Box>
      )}

      {!loading && error && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          action={onRetry ? (
            <Button color="inherit" size="small" onClick={onRetry}>
              Try again
            </Button>
          ) : undefined}
        >
          {error}
        </Alert>
      )}

      {!loading && !error && files.length === 0 && (
        <Alert severity="info">No pronunciation files for this language.</Alert>
      )}

      {files.length > 0 && (
        <TextField
          label="Filter files"
          placeholder="Word, speaker, or file name"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 1, backgroundColor: "#fff" }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CdxIcon icon={cdxIconFunnel} decorative />
              </InputAdornment>
            ),
            endAdornment: filter ? (
              <InputAdornment position="end">
                <IconButton size="small" aria-label="Clear filter" onClick={() => setFilter("")}>
                  <CdxIcon icon={cdxIconClear} decorative />
                </IconButton>
              </InputAdornment>
            ) : undefined,
          }}
        />
      )}

      {files.length > 0 && visibleFiles.length === 0 && (
        <Alert severity="info">No files match “{filter.trim()}”.</Alert>
      )}

      {visibleFiles.length > 0 && (
        <List aria-label="Pronunciation files">
          {visibleFiles.map((file, index) => {
            const word = displayWord(file.word) || "Word not parsed";
            const speaker = file.speaker || "Unknown speaker";
            return (
              <ListItemButton
                key={fileKey(file, index)}
                selected={file.title === selectedTitle}
                onClick={() => onSelect(file)}
                sx={{
                  "&:focus-visible": {
                    outline: (theme) => `2px solid ${theme.palette.primary.main}`,
                    outlineOffset: "-2px",
                  },
                }}
              >
                <ListItemText
                  sx={{ minWidth: 0 }}
                  primary={word}
                  secondary={
                    <>
                      <span>{speaker} · </span>
                      <Link
                        href={commonsFileUrl(file.title)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(event) => event.stopPropagation()}
                        sx={{ overflowWrap: "anywhere" }}
                      >
                        {file.title}
                      </Link>
                    </>
                  }
                />
              </ListItemButton>
            );
          })}
        </List>
      )}
    </Box>
  );
};

export default PronunciationFileList;
