import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link as RouterLink } from "react-router-dom";
import { cdxIconSearch } from "@wikimedia/codex-icons";
import { CdxIcon } from "../codex/CdxIcon";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  InputAdornment,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { CdxDialog } from "../codex/CdxDialog";

import { redirectToWikimediaLogin } from "../../auth/login";
import { clearPendingMatch, readPendingMatch, savePendingMatch } from "../../auth/pendingMatch";
import { readToken } from "../../auth/session";
import AudioPlayer from "../audio/AudioPlayer";
import LicenceNotice from "../licence-notice";
import Pagination from "../Pagination/Pagination";
import {
  addPronunciation,
  apiErrorMessage,
  matchLexemes,
} from "../../services/api";
import type { CommonsFile, FormCandidate } from "../../services/types";
import { commonsFileUrl, wikidataFormUrl } from "../../utils/urls";
import { displayWord } from "../../utils/words";

const NO_FALLBACKS: string[] = [];

interface FileMatchPanelProps {
  file: CommonsFile;
  lang: string;
  langQid: string | null;
  languageLabel: string;
}


function wikidataSearchUrl(word: string): string {
  const params = new URLSearchParams({
    search: word,
    title: "Special:Search",
    ns146: "1",
  });
  return `https://www.wikidata.org/w/index.php?${params.toString()}`;
}

function candidateKey(candidate: FormCandidate, index: number): string {
  return candidate.form_id || `${candidate.lexeme_id || "lexeme"}-${index}`;
}

function lemmaLanguageLabel(candidate: FormCandidate, languageLabel: string, langQid: string | null): string {
  const code = candidate.lemma_language;
  const sameLanguage = Boolean(langQid && candidate.language_qid === langQid);
  const name = sameLanguage ? languageLabel : null;
  if (name && code) {
    return `${name} · ${code}`;
  }
  return name || code || "Language unknown";
}

const FileMatchPanel: React.FC<FileMatchPanelProps> = ({
  file,
  lang,
  langQid,
  languageLabel,
}) => {
  const parsedWord = displayWord(file.word);
  const [query, setQuery] = useState(parsedWord);
  const [candidates, setCandidates] = useState<FormCandidate[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searching, setSearching] = useState(false);
  const [selectedFormId, setSelectedFormId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);

  const [loginError, setLoginError] = useState<string | null>(null);
  const [loginLoading, setLoginLoading] = useState(false);

  const [confirmOpen, setConfirmOpen] = useState(false);
  const [varietyQid, setVarietyQid] = useState("");
  const [posting, setPosting] = useState(false);
  const [postError, setPostError] = useState<string | null>(null);
  const [postSuccess, setPostSuccess] = useState<string | null>(null);

  const canPlay = Boolean(file.url && file.url.startsWith("http"));
  const hasSession = Boolean(readToken());
  const selected = candidates.find((candidate) => candidate.form_id === selectedFormId) ?? null;
  const searchSeq = useRef(0);
  const resumedConfirm = useRef(false);
  const pageTokensRef = useRef<(string | undefined)[]>([undefined]);
  const activeWordRef = useRef(parsedWord);

  const runSearch = useCallback((word: string, targetPage = 1) => {
    const trimmed = word.trim();
    const seq = searchSeq.current + 1;
    searchSeq.current = seq;
    setSelectedFormId(null);
    setPostSuccess(null);
    setCandidates([]);
    if (targetPage === 1) {
      pageTokensRef.current = [undefined];
      setPage(1);
      setPageCount(1);
    }
    if (!trimmed) {
      setSearchError("Enter a word to search Wikidata.");
      setSearching(false);
      return;
    }

    activeWordRef.current = trimmed;
    const continueToken = pageTokensRef.current[targetPage - 1];
    setSearching(true);
    setSearchError(null);
    matchLexemes(lang, [{
      title: file.title,
      word: trimmed,
      url: file.url,
      ...(continueToken ? { continue: continueToken } : {}),
    }])
      .then((response) => {
        if (searchSeq.current !== seq) {
          return;
        }
        const result = response.results?.[0];
        if (result?.error) {
          setCandidates([]);
          setSearchError(result.error);
          return;
        }
        setCandidates(result?.candidates ?? []);
        const nextToken = result?.continue?.trim() ? result.continue : null;
        if (nextToken) {
          pageTokensRef.current[targetPage] = nextToken;
        } else {
          pageTokensRef.current = pageTokensRef.current.slice(0, targetPage);
        }
        setPage(targetPage);
        setPageCount(pageTokensRef.current.length);
      })
      .catch((error: unknown) => {
        if (searchSeq.current !== seq) {
          return;
        }
        setCandidates([]);
        setSearchError(apiErrorMessage(error));
      })
      .finally(() => {
        if (searchSeq.current === seq) {
          setSearching(false);
        }
      });
  }, [file.title, file.url, lang]);

  useEffect(() => {
    const pending = readPendingMatch();
    const resume = Boolean(
      pending
      && readToken()
      && pending.lang === lang
      && pending.file.title === file.title
      && pending.formId,
    );

    setQuery(parsedWord);
    setPostError(null);
    setLoginError(null);

    if (resume && pending) {
      resumedConfirm.current = true;
      setSearchError(null);
      setSearching(false);
      setCandidates([pending.candidate]);
      setSelectedFormId(pending.formId);
      setConfirmOpen(true);
      return;
    }

    resumedConfirm.current = false;
    setConfirmOpen(false);
    runSearch(parsedWord);
  }, [file.title, lang, parsedWord, runSearch]);

  const handleMatch = () => {
    if (!selected?.form_id) {
      return;
    }
    setPostError(null);
    setLoginError(null);
    setVarietyQid("");
    setConfirmOpen(true);
  };

  const handleLogin = () => {
    if (!selected?.form_id) {
      return;
    }
    setLoginLoading(true);
    setLoginError(null);
    savePendingMatch({
      lang,
      file,
      formId: selected.form_id,
      candidate: selected,
    });
    redirectToWikimediaLogin()
      .catch((error: unknown) => {
        clearPendingMatch();
        setLoginError(apiErrorMessage(error));
        setLoginLoading(false);
      });
  };

  const dismissConfirm = () => {
    if (posting) {
      return;
    }
    clearPendingMatch();
    setConfirmOpen(false);
    if (resumedConfirm.current) {
      setSelectedFormId(null);
      resumedConfirm.current = false;
    }
  };

  const handleConfirm = () => {
    if (!selected?.form_id) {
      return;
    }
    if (!hasSession) {
      handleLogin();
      return;
    }
    if (!langQid) {
      setPostError("This language has no Wikidata QID, so the pronunciation cannot be saved.");
      return;
    }
    setPosting(true);
    setPostError(null);
    const trimmedVariety = varietyQid.trim();
    addPronunciation({
      formid: selected.form_id,
      filename: file.title,
      lang_wdqid: langQid,
      ...(trimmedVariety ? { variety_qid: trimmedVariety } : {}),
    })
      .then((result) => {
        clearPendingMatch();
        resumedConfirm.current = false;
        setPostSuccess(`Added pronunciation on ${result.form_id}.`);
        setVarietyQid("");
        setConfirmOpen(false);
      })
      .catch((error: unknown) => {
        setPostError(apiErrorMessage(error));
      })
      .finally(() => {
        setPosting(false);
      });
  };

  const shownWord = parsedWord || file.title;

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, minWidth: 0 }}>
      <Paper variant="outlined" sx={{ p: 2 }}>
        <Typography variant="h6" component="h2" sx={{ color: "#222", lineHeight: 1.2 }}>
          {shownWord}
        </Typography>
        <Typography variant="body2" sx={{ color: "#72777d", mb: 1.5, overflowWrap: "anywhere" }}>
          {file.speaker || "Unknown speaker"} ·{" "}
          <Link
            href={commonsFileUrl(file.title)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {file.title}
          </Link>
        </Typography>
        {canPlay && file.url ? (
          <AudioPlayer
            key={file.title}
            compact
            audioUrl={file.url}
            title={shownWord}
            fallbackFormats={NO_FALLBACKS}
          />
        ) : (
          <Alert severity="warning">This file has no playable URL yet.</Alert>
        )}
      </Paper>

      <Paper variant="outlined" sx={{ p: 2 }}>
      <Typography variant="subtitle2" component="h3" sx={{ mb: 1, color: "#222" }}>
        Search Wikidata
      </Typography>
      <Box sx={{ display: "flex", gap: 1, alignItems: "center", mb: 1, flexWrap: "wrap" }}>
        <TextField
          placeholder="Type a word (vowel/forms, optional), then search"
          value={query}
          fullWidth
          size="small"
          hiddenLabel
          aria-label="Search Wikidata"
          sx={{ minWidth: 0, flex: "1 1 180px" }}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              runSearch(query);
            }
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <CdxIcon icon={cdxIconSearch} decorative />
              </InputAdornment>
            ),
          }}
        />
        <Button
          variant="contained"
          onClick={() => runSearch(query)}
          disabled={searching}
          sx={{ whiteSpace: "nowrap", flexShrink: 0 }}
        >
          Search
        </Button>
      </Box>
      {query.trim() && (
        <Link
          href={wikidataSearchUrl(query.trim())}
          target="_blank"
          rel="noopener noreferrer"
          variant="body2"
          sx={{ display: "inline-block", mb: 1.5 }}
        >
          Open this search on Wikidata
        </Link>
      )}

      {searching && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, py: 2 }}>
          <CircularProgress size={22} />
          <Typography variant="body2" sx={{ color: "#72777d" }}>
            Searching lexemes…
          </Typography>
        </Box>
      )}

      {searchError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {searchError}
        </Alert>
      )}

      {!searching && !searchError && candidates.length === 0 && (
        <Alert severity="info" sx={{ mb: 2 }}>
          No lexeme forms matched this word.
        </Alert>
      )}

      {postSuccess && (
        <Alert severity="success" sx={{ mb: 2 }}>
          {postSuccess}
        </Alert>
      )}

      {candidates.length > 0 && (
        <List aria-label="Lexeme forms" sx={{ mb: 1.5, maxHeight: "46vh", overflow: "auto" }}>
          {candidates.map((candidate, index) => {
            const formId = candidate.form_id;
            const primary = candidate.form_representation || candidate.lemma || "Unlabeled form";
            const language = lemmaLanguageLabel(candidate, languageLabel, langQid);
            const features = candidate.grammatical_features ?? [];
            return (
              <ListItemButton
                key={candidateKey(candidate, index)}
                selected={formId === selectedFormId}
                disabled={!formId}
                onClick={() => setSelectedFormId(formId)}
                sx={{ alignItems: "flex-start", border: "1px solid #eaecf0", borderRadius: 1, mb: 1 }}
              >
                <ListItemText
                  sx={{ minWidth: 0, overflowWrap: "anywhere" }}
                  primary={
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexWrap: "wrap" }}>
                      <span>{primary}</span>
                      {candidate.confidence && (
                        <Chip
                          label={candidate.confidence}
                          size="small"
                          color={candidate.confidence === "exact" ? "success" : "default"}
                          sx={{ textTransform: "capitalize", height: 20, fontSize: "0.75rem" }}
                        />
                      )}
                      {candidate.already_has_audio && (
                        <Chip
                          label="already has audio"
                          size="small"
                          color="warning"
                          variant="outlined"
                          sx={{ height: 20, fontSize: "0.75rem" }}
                        />
                      )}
                    </Box>
                  }
                  secondary={
                    <>
                      <Typography component="span" variant="body2" sx={{ display: "block", color: "#202122" }}>
                        {language}
                      </Typography>
                      <Typography component="span" variant="body2" sx={{ display: "block", color: "#54595d" }}>
                        {candidate.description || "No description on Wikidata"}
                      </Typography>
                      <Typography component="span" variant="caption" sx={{ display: "block", mt: 0.5 }}>
                        {formId ? (
                          <>
                            <Link
                              href={wikidataFormUrl(formId)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                            >
                              {formId}
                            </Link>
                            {candidate.lexeme_id && (
                              <Link
                                component={RouterLink}
                                to={`/lexeme/${encodeURIComponent(candidate.lexeme_id)}`}
                                state={{ file, lang, langQid, languageLabel }}
                                onClick={(event) => event.stopPropagation()}
                                sx={{ ml: 1 }}
                              >
                                View lexeme
                              </Link>
                            )}
                          </>
                        ) : "No form id"}
                        {candidate.already_has_audio ? " · already has audio" : ""}
                        {features.length > 0 && " · "}
                        {features.map((qid, featureIndex) => (
                          <React.Fragment key={qid}>
                            {featureIndex > 0 && ", "}
                            <Link
                              href={wikidataFormUrl(qid)}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(event) => event.stopPropagation()}
                            >
                              {qid}
                            </Link>
                          </React.Fragment>
                        ))}
                      </Typography>
                    </>
                  }
                />
              </ListItemButton>
            );
          })}
        </List>
      )}

      {!searchError && pageCount > 1 && (
        <Pagination
          pageCount={pageCount}
          page={page}
          onPageChange={({ selected }) => {
            runSearch(activeWordRef.current, selected + 1);
          }}
        />
      )}

      <Button
        variant="contained"
        onClick={handleMatch}
        disabled={!selected?.form_id || searching}
        sx={{ width: { xs: "100%", sm: "auto" } }}
      >
        {selected?.form_id ? `Match audio to ${selected.form_id}` : "Match audio"}
      </Button>
      </Paper>

      <CdxDialog
        open={confirmOpen}
        onClose={dismissConfirm}
        title="Match this recording"
        primaryAction={{
          label: hasSession
            ? (posting ? "Saving…" : "Match audio")
            : "Log in to publish this match",
          actionType: "progressive",
          onClick: handleConfirm,
          disabled: hasSession ? posting || !langQid : loginLoading,
        }}
        defaultAction={{
          label: "Cancel",
          onClick: dismissConfirm,
          disabled: posting || loginLoading,
        }}
      >
        <Typography variant="body2" sx={{ mb: 1 }}>
          <Typography component="strong" sx={{ fontWeight: 600, mr: 0.5 }}>
            Form:
          </Typography>
          {selected?.form_id ? (
            <Link
              href={wikidataFormUrl(selected.form_id)}
              target="_blank"
              rel="noopener noreferrer"
            >
              {selected.form_id}
            </Link>
          ) : (
            "none"
          )}
        </Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>
          <Typography component="strong" sx={{ fontWeight: 600, mr: 0.5 }}>
            Representation:
          </Typography>
          {selected?.form_representation || selected?.lemma || "Unlabeled form"}
        </Typography>
        <Typography variant="body2" sx={{ mb: 1 }}>
          <Typography component="strong" sx={{ fontWeight: 600, mr: 0.5 }}>
            File:
          </Typography>
          <Link
            href={commonsFileUrl(file.title)}
            target="_blank"
            rel="noopener noreferrer"
          >
            {file.title}
          </Link>
        </Typography>
        <Typography variant="body2">
          <Typography component="strong" sx={{ fontWeight: 600, mr: 0.5 }}>
            Language:
          </Typography>
          {langQid || "missing QID"}
        </Typography>
        <TextField
          label="Variety QID (optional)"
          placeholder="e.g. Q1860"
          value={varietyQid}
          onChange={(event) => setVarietyQid(event.target.value)}
          disabled={posting}
          fullWidth
          size="small"
          sx={{ mt: 2 }}
        />
        <LicenceNotice />
        {loginError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {loginError}
          </Alert>
        )}
        {postError && (
          <Alert severity="error" sx={{ mt: 2 }}>
            {postError}
          </Alert>
        )}
      </CdxDialog>
    </Box>
  );
};

export default FileMatchPanel;
