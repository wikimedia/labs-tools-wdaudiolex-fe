import React from "react";
import { Box, Container, Link, Paper, Typography } from "@mui/material";

const PrivacyPage: React.FC = () => {
  return (
    <Container maxWidth="md">
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Privacy
        </Typography>
        <Typography variant="body1" color="text.secondary">
          This page explains what WDAudioLex stores in your browser and what happens when you contribute.
        </Typography>
      </Box>

      <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 }, mb: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Information stored in your browser
        </Typography>
        <Typography variant="body1" paragraph>
          When you sign in, WDAudioLex stores your Wikimedia session token, username, and preferred languages
          in this browser&apos;s local storage. The session token lets the app make requests on your behalf.
        </Typography>
        <Typography variant="body1" paragraph>
          These values remain in your browser until you log out or clear this site&apos;s browser storage. The
          app also temporarily stores an OAuth request token while you sign in; after a successful
          sign-in callback, it is removed from browser storage.
        </Typography>

        <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 3 }}>
          Your contributions
        </Typography>
        <Typography variant="body1" paragraph>
          When you add a pronunciation, WDAudioLex sends the edit to Wikidata under your signed-in account.
          Wikidata edits are public and are associated with that account.
        </Typography>

        <Typography variant="body1" paragraph>
          When you save a match, WDAudioLex stores a contribution record containing
          your username, the form ID, the language code, the audio filename, and
          the date and time of the contribution. It stores this information as
          contribution metadata, not the actual audio file.
        </Typography>
        
        <Typography variant="h5" component="h2" gutterBottom sx={{ mt: 3 }}>
          Logging out
        </Typography>
        <Typography variant="body1">
          Choose your username in the account menu and select <strong>Log out</strong>. This clears the
          session token, username, and preferred languages stored by WDAudioLex in this browser. Logging out
          does not remove edits already made on Wikidata.
        </Typography>
      </Paper>

      <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
        For more information about public Wikidata contributions, see the{" "}
        <Link href="https://www.wikidata.org/wiki/Wikidata:Introduction" target="_blank" rel="noopener noreferrer">
          Wikidata introduction
        </Link>
        .
      </Typography>
    </Container>
  );
};

export default PrivacyPage;
