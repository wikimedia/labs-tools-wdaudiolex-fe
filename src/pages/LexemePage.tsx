import React, { useEffect, useState } from "react";
import { Link as RouterLink, useLocation, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Link,
  Paper,
  Stack,
  Typography,
} from "@mui/material";

import AudioPlayer from "../components/audio/AudioPlayer";
import FileMatchPanel from "../components/lexeme/FileMatchPanel";
import { apiErrorMessage, getCommonsFileUrl, getLexeme } from "../services/api";
import type { CommonsFile, WikidataLexeme } from "../services/types";

interface MatchContext {
  file: CommonsFile;
  lang: string;
  langQid: string | null;
  languageLabel: string;
}

function firstValue(values?: Record<string, { value: string }>): string | null {
  if (!values) return null;
  return Object.values(values).find((entry) => entry?.value)?.value ?? null;
}

function audioFilename(value: unknown): string | null {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (value && typeof value === "object" && "text" in value) {
    const text = (value as { text?: unknown }).text;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  }
  return null;
}

function wikidataUrl(id: string): string {
  return `https://www.wikidata.org/wiki/Special:EntityPage/${encodeURIComponent(id)}`;
}

const WikidataRecording: React.FC<{ filename: string }> = ({ filename }) => {
  const [url, setUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    getCommonsFileUrl(filename)
      .then((fileUrl) => {
        if (!cancelled) setUrl(fileUrl);
      })
      .catch(() => {
        if (!cancelled) setUrl(null);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [filename]);

  if (loading) {
    return <Typography variant="caption" color="text.secondary">Checking recording on Wikimedia Commons…</Typography>;
  }

  if (!url) {
    const title = filename.replace(/^File:/i, "");
    return (
      <Typography variant="body2" color="text.secondary">
        Could not find or load this recording on Wikimedia Commons: {" "}
        <Link href={`https://commons.wikimedia.org/wiki/File:${encodeURIComponent(title.replace(/ /g, "_"))}`} target="_blank" rel="noopener noreferrer">
          {filename}
        </Link>
      </Typography>
    );
  }

  return <AudioPlayer compact audioUrl={url} title={filename} fallbackFormats={[]} />;
};

const LexemePage: React.FC = () => {
  const { id = "" } = useParams<{ id: string }>();
  const location = useLocation();
  const matchContext = location.state as MatchContext | null;
  const [lexeme, setLexeme] = useState<WikidataLexeme | null>(null);
  const [labels, setLabels] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setLexeme(null);
    setLabels({});

    getLexeme(id)
      .then((result) => {
        if (!cancelled) {
          setLexeme(result.lexeme);
          setLabels(result.labels || {});
        }
      })
      .catch((requestError: unknown) => {
        if (!cancelled) setError(apiErrorMessage(requestError));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <Box role="status" sx={{ display: "flex", justifyContent: "center", py: 8 }}>
        <CircularProgress aria-label="Loading lexeme" />
      </Box>
    );
  }

  if (error || !lexeme) {
    return (
      <Box sx={{ maxWidth: 760, mx: "auto", py: 3 }}>
        <Button component={RouterLink} to="/" sx={{ mb: 2 }}>Back to recordings</Button>
        <Alert severity="error">{error || "This lexeme could not be found."}</Alert>
      </Box>
    );
  }

  const lemma = firstValue(lexeme.lemmas);

  return (
    <Box sx={{ maxWidth: 960, mx: "auto", py: 2 }}>
      <Button component={RouterLink} to="/" sx={{ mb: 1 }}>Back to recordings</Button>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 2 }}>
        <Typography variant="h4" component="h1" sx={{ mb: 1 }}>
          {lemma || lexeme.id}
        </Typography>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5}>
          {lexeme.language && (
            <Typography variant="body2">
              Language: <Link href={wikidataUrl(lexeme.language)} target="_blank" rel="noopener noreferrer">{labels[lexeme.language] || matchContext?.languageLabel || lexeme.language}</Link>
            </Typography>
          )}
          {lexeme.lexicalCategory && (
            <Typography variant="body2">
              Word type: <Link href={wikidataUrl(lexeme.lexicalCategory)} target="_blank" rel="noopener noreferrer">{labels[lexeme.lexicalCategory] || lexeme.lexicalCategory}</Link>
            </Typography>
          )}
          <Typography variant="body2">
            <Link href={wikidataUrl(lexeme.id)} target="_blank" rel="noopener noreferrer">Open on Wikidata</Link>
          </Typography>
        </Stack>
      </Paper>

      {lexeme.senses?.length > 0 && (
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 2 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>Meanings</Typography>
          <Stack spacing={1.5}>
            {lexeme.senses.map((sense, index) => {
              const gloss = firstValue(sense.glosses);
              return gloss ? (
                <Box key={sense.id || index}>
                  <Typography>{gloss}</Typography>
                  {sense.id && <Typography variant="caption" color="text.secondary">{sense.id}</Typography>}
                </Box>
              ) : null;
            })}
          </Stack>
        </Paper>
      )}

      {lexeme.forms?.length > 0 && (
        <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 2 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>Word forms and recordings</Typography>
          <Stack spacing={1.5}>
            {lexeme.forms.map((form) => {
              const representation = firstValue(form.representations);
              const features = form.grammaticalFeatures || [];
              const recordings = (form.claims?.P443 || [])
                .map((claim) => audioFilename(claim.mainsnak?.datavalue?.value))
                .filter((filename): filename is string => Boolean(filename));
              return (
                <Paper key={form.id} variant="outlined" sx={{ p: 2 }}>
                  <Typography variant="h6" component="h3">{representation || form.id}</Typography>
                  {features.length > 0 && (
                    <Typography variant="body2" sx={{ mt: 0.5 }}>
                      Grammar: {features.map((feature, index) => (
                        <React.Fragment key={feature}>
                          {index > 0 ? ", " : ""}
                          <Link href={wikidataUrl(feature)} target="_blank" rel="noopener noreferrer">{labels[feature] || feature}</Link>
                        </React.Fragment>
                      ))}
                    </Typography>
                  )}
                  {recordings.map((filename) => (
                    <Box key={filename} sx={{ mt: 1.5 }}>
                      <WikidataRecording filename={filename} />
                    </Box>
                  ))}
                  {form.id && (
                    <Link href={wikidataUrl(form.id)} target="_blank" rel="noopener noreferrer" variant="body2">
                      {form.id}
                    </Link>
                  )}
                </Paper>
              );
            })}
          </Stack>
        </Paper>
      )}

      {matchContext?.file ? (
        <Box sx={{ mt: 3 }}>
          <Typography variant="h5" component="h2" sx={{ mb: 1.5 }}>Match this recording</Typography>
          <FileMatchPanel
            file={matchContext.file}
            lang={matchContext.lang}
            langQid={matchContext.langQid}
            languageLabel={matchContext.languageLabel}
          />
        </Box>
      ) : (
        <Alert severity="info" sx={{ mt: 2 }}>
          To match a recording with this word, <Link component={RouterLink} to="/">choose a recording</Link> first.
        </Alert>
      )}
    </Box>
  );
};

export default LexemePage;
