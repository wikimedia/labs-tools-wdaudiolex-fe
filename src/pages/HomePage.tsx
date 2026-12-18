import React, { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  CircularProgress,
  Paper,
  Typography,
} from "@mui/material";

import { readPendingMatch } from "../auth/pendingMatch";
import { CdxMessage } from "../components/codex/CdxMessage";
import FileMatchPanel from "../components/lexeme/FileMatchPanel";
import LanguageSelect, {
  languageCode,
} from "../components/lexeme/LanguageSelect";
import PronunciationFileList from "../components/lexeme/PronunciationFileList";
import Pagination from "../components/Pagination/Pagination";
import CategoryFilter from "../components/lexeme/CategoryFilter";
import {
  apiErrorMessage,
  getCommonsFiles,
  getLanguages,
} from "../services/api";
import type { CommonsFile, Language } from "../services/types";
import { readLastLanguage, saveLastLanguage } from "../utils/Language";

const FILE_PAGE_SIZE = 20;

const HomePage: React.FC = () => {
  const [languages, setLanguages] = useState<Language[]>([]);
  const [languagesLoading, setLanguagesLoading] = useState(true);
  const [languagesError, setLanguagesError] = useState<string | null>(null);
  const [languageAttempt, setLanguageAttempt] = useState(0);

  const [selectedLanguage, setSelectedLanguage] = useState<Language | null>(
    null,
  );
  const [files, setFiles] = useState<CommonsFile[]>([]);
  const [filesLoading, setFilesLoading] = useState(false);
  const [filesError, setFilesError] = useState<string | null>(null);
  const [filesCanRetry, setFilesCanRetry] = useState(false);
  const [fileAttempt, setFileAttempt] = useState(0);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const pageTokensRef = useRef<(string | undefined)[]>([undefined]);
  const [selectedFile, setSelectedFile] = useState<CommonsFile | null>(null);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLanguagesLoading(true);
    setLanguagesError(null);

    getLanguages()
      .then((rows) => {
        if (cancelled) {
          return;
        }
        setLanguages(rows);
        const pending = readPendingMatch();
        if (pending) {
          const match = rows.find(
            (language) => languageCode(language) === pending.lang,
          );
          if (match) {
            setSelectedLanguage(match);
            setSelectedFile(pending.file);
            return;
          }
        }
        const lastLangCode = readLastLanguage();
        if (lastLangCode) {
          const match = rows.find(
            (language) => languageCode(language) === lastLangCode,
          );
          if (match) {
            setSelectedLanguage(match);
          }
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setLanguagesError(apiErrorMessage(error));
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLanguagesLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [languageAttempt]);

  useEffect(() => {
    if (!selectedLanguage) {
      setFiles([]);
      setFilesLoading(false);
      setFilesError(null);
      setFilesCanRetry(false);
      setSelectedFile(null);
      pageTokensRef.current = [undefined];
      setPage(1);
      setPageCount(1);
      return;
    }

    const lang = languageCode(selectedLanguage);
    if (!lang) {
      setFiles([]);
      setFilesLoading(false);
      setFilesCanRetry(false);
      setFilesError("This language has no code the API can use.");
      setSelectedFile(null);
      pageTokensRef.current = [undefined];
      setPage(1);
      setPageCount(1);
      return;
    }

    let cancelled = false;
    setFiles([]);
    setFilesLoading(true);
    setFilesError(null);
    setFilesCanRetry(false);

    const continueToken = pageTokensRef.current[page - 1];

    getCommonsFiles({
      lang,
      limit: FILE_PAGE_SIZE,
      ...(continueToken ? { continueToken } : {}),
      ...(selectedCategory ? { category: selectedCategory } : {}),
    })
      .then((response) => {
        if (!cancelled) {
          setFiles(response.files ?? []);
          const nextToken = response.continue?.trim()
            ? response.continue
            : null;
          if (nextToken) {
            pageTokensRef.current[page] = nextToken;
          } else {
            pageTokensRef.current = pageTokensRef.current.slice(0, page);
          }
          setPageCount(pageTokensRef.current.length);
        }
      })
      .catch((error: unknown) => {
        if (!cancelled) {
          setFiles([]);
          setFilesError(apiErrorMessage(error));
          setFilesCanRetry(true);
        }
      })
      .finally(() => {
        if (!cancelled) {
          setFilesLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedLanguage, selectedCategory, page, fileAttempt]);

  const selectedLang = selectedLanguage ? languageCode(selectedLanguage) : "";

  return (
    <Box>
      <Box sx={{ mb: 2 }}>
        <Typography
          variant="h5"
          component="h1"
          sx={{ fontWeight: 400, color: "#222" }}
        >
          Match pronunciation files to Wikidata lexemes
        </Typography>
        <Typography variant="body2" sx={{ color: "#72777d" }}>
          Choose a language and a recording. The player, search, and matches
          stay on the right.
        </Typography>
      </Box>

      <Box sx={{ mb: 2 }}>
        <LanguageSelect
          languages={languages}
          value={selectedLanguage}
          loading={languagesLoading}
          onChange={(next) => {
            setSelectedLanguage(next);
            saveLastLanguage(next ? languageCode(next) : null);
            pageTokensRef.current = [undefined];
            setPage(1);
            setPageCount(1);
            setSelectedFile(null);
          }}
        />
      </Box>

      {languagesError && (
        <Box sx={{ mb: 3, display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
          <Box sx={{ flex: "1 1 240px", minWidth: 0 }}>
            <CdxMessage type="error" message={languagesError} />
          </Box>
          <Button
            size="small"
            onClick={() => setLanguageAttempt((attempt) => attempt + 1)}
          >
            Try again
          </Button>
        </Box>
      )}

      {!selectedLanguage && !languagesError && (
        <Paper
          variant="outlined"
          sx={{
            p: 3,
            backgroundColor: "#f8f9fa",
            borderColor: "#a2a9b1",
          }}
        >
          <Box
            sx={{ display: "flex", alignItems: "center", gap: 1 }}
            role="status"
          >
            {languagesLoading && <CircularProgress size={22} />}
            <Typography color="text.secondary">
              {languagesLoading
                ? "Loading languages…"
                : "Select a language to see pronunciation files."}
            </Typography>
          </Box>
        </Paper>
      )}

      {selectedLanguage && (
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              lg: "minmax(0, 2fr) minmax(0, 3fr)",
            },
            gap: { xs: 2, md: 4 },
            alignItems: "start",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              variant="h6"
              component="h2"
              gutterBottom
              sx={{ color: "#222" }}
            >
              {selectedLanguage.label}
            </Typography>
            <Typography variant="body2" sx={{ color: "#72777d", mb: 2 }}>
              {selectedLanguage.commons_category ||
                "Lingua Libre pronunciation files"}
            </Typography>
            <Box sx={{ mb: 2 }}>
              <CategoryFilter
                disabled={filesLoading}
                onCategoryChange={(nextCategory) => {
                  setSelectedCategory(nextCategory);
                  pageTokensRef.current = [undefined];
                  setPage(1);
                  setPageCount(1);
                  setSelectedFile(null);
                }}
              />
            </Box>

            <Box
              sx={{
                p: { xs: 1.5, sm: 2 },
                borderRadius: 1,
                backgroundColor: "#f8f9fa",
                border: "1px solid #a2a9b1",
                maxHeight: { xs: "45vh", md: "70vh" },
                overflow: "auto",
              }}
            >
              <PronunciationFileList
                key={selectedLang}
                files={files}
                loading={filesLoading}
                error={filesError}
                selectedTitle={selectedFile?.title ?? null}
                onSelect={(file: CommonsFile) => setSelectedFile(file)}
                {...(filesCanRetry
                  ? { onRetry: () => setFileAttempt((attempt) => attempt + 1) }
                  : {})}
              />
              {!filesError && pageCount > 1 && (
                <Pagination
                  pageCount={pageCount}
                  page={page}
                  onPageChange={({ selected }) => setPage(selected + 1)}
                />
              )}
            </Box>
          </Box>

          <Box
            sx={{ minWidth: 0, position: { md: "sticky" }, top: { md: 16 } }}
          >
            {selectedFile && selectedLang ? (
              <FileMatchPanel
                file={selectedFile}
                lang={selectedLang}
                langQid={selectedLanguage.qid}
                languageLabel={selectedLanguage.label}
              />
            ) : (
              <Paper
                variant="outlined"
                sx={{
                  p: 3,
                  backgroundColor: "#f8f9fa",
                  borderColor: "#a2a9b1",
                }}
              >
                <Typography sx={{ color: "#72777d" }}>
                  Select a recording to open the player, search Wikidata, and
                  match a lexeme form.
                </Typography>
              </Paper>
            )}
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default HomePage;
