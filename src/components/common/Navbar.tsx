import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import PersonIcon from "@mui/icons-material/Person";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import AccountMenu from "./AccountMenu";

import { redirectToWikimediaLogin } from "../../auth/login";
import { apiErrorMessage } from "../../services/api";

const Navbar: React.FC = () => {
  const wikiGray = "#f8f9fa";
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  const handleLogin = () => {
    if (loginLoading) {
      return;
    }
    setLoginLoading(true);
    setLoginError(null);
    redirectToWikimediaLogin().catch((error: unknown) => {
      setLoginError(apiErrorMessage(error));
      setLoginLoading(false);
    });
  };

  return (
    <AppBar 
      position="static" 
      sx={{ 
        backgroundColor: wikiGray,
        color: "#202122",
        boxShadow: "none",
        borderBottom: "1px solid #eaecf0",
        mb: 2
      }}
    >
      <Toolbar
        sx={{
          width: "100%",
          maxWidth: "80rem",
          mx: "auto",
          px: { xs: 2, sm: 3, lg: 4 },
          flexWrap: "wrap",
          gap: { xs: 1, sm: 0 },
          py: { xs: 1.5, sm: 0 },
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, flexGrow: 1, minWidth: 0, flexBasis: { xs: "100%", sm: "auto" }, justifyContent: { xs: "center", sm: "flex-start" }, mb: { xs: 1, sm: 0 } }}>
          <Box
            component="img"
            src="/logo.jpg"
            alt="WDAudioLex"
            sx={{ width: 48, height: 48, borderRadius: 1, display: "block", flexShrink: 0 }}
          />
          <Typography
            component="span"
            aria-hidden
            sx={{ color: "#a2a9b1", px: 1, lineHeight: 1, fontWeight: 300 }}
          >
            |
          </Typography>
          <Typography 
            variant="h6" 
            component="div" 
            sx={{ 
              fontFamily: "\"Libertinus Serif\", \"Linux Libertine\", \"Georgia\", \"Times\", serif",
              fontWeight: "normal",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            Audio Lexeme Matching
          </Typography>
        </Box>
        
        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, justifyContent: { xs: "center", sm: "flex-end" }, flexBasis: { xs: "100%", sm: "auto" } }}>
          <Button 
            color="inherit" 
            component={Link} 
            to="/"
            startIcon={<HomeIcon />}
            sx={{ 
              color: "#202122",
              "&:hover": {
                backgroundColor: "rgba(51, 102, 204, 0.1)"
              }
            }}
          >
            Home
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/contributions"
            startIcon={<PersonIcon />}
            sx={{ 
              color: "#202122",
              "&:hover": {
                backgroundColor: "rgba(51, 102, 204, 0.1)"
              }
            }}
          >
            My Contributions
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            to="/help"
            startIcon={<HelpOutlineIcon />}
            sx={{ 
              color: "#202122",
              "&:hover": {
                backgroundColor: "rgba(51, 102, 204, 0.1)"
              }
            }}
          >
            Help
          </Button>
          <AccountMenu />
        </Box>
      </Toolbar>
      {loginError && (
        <Box sx={{ width: "100%", maxWidth: "80rem", mx: "auto", px: { xs: 2, sm: 3, lg: 4 }, pb: 1 }}>
          <Alert severity="error">{loginError}</Alert>
        </Box>
      )}
    </AppBar>
  );
};

export default Navbar; 