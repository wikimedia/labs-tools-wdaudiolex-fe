import React from "react";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const progressive = "var(--background-color-progressive, #36c)";
const progressiveHover = "var(--background-color-progressive--hover, #3056a9)";
const progressiveText = "var(--color-progressive, #36c)";
const baseText = "var(--color-base, #202122)";
const inverted = "var(--color-inverted, #fff)";
const borderBase = "var(--border-color-base, #a2a9b1)";
const borderSubtle = "var(--border-color-subtle, #c8ccd1)";
const radius = "var(--border-radius-base, 2px)";
const controlHeight = "var(--min-size-interactive-pointer, 32px)";

const wikiTheme = createTheme({
  palette: {
    primary: {
      main: "#36c",
      dark: "#3056a9",
      light: "#eaf3ff",
      contrastText: "#fff",
    },
    error: {
      main: "#bf3c2c",
      dark: "#9f3526",
      light: "#ffe9e5",
    },
    warning: {
      main: "#ab7f2a",
      dark: "#ac6600",
      light: "#fef6e7",
    },
    success: {
      main: "#177860",
      dark: "#14866d",
      light: "#dff2eb",
    },
    text: {
      primary: "#202122",
      secondary: "#54595d",
      disabled: "#a2a9b1",
    },
    background: {
      default: "#fff",
      paper: "#fff",
    },
    divider: "#c8ccd1",
  },
  typography: {
    fontFamily: "var(--font-family-base, sans-serif)",
    button: {
      textTransform: "none",
      fontWeight: 700,
    },
    h1: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
    h2: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
    h3: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
    h4: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
    h5: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
    h6: { fontFamily: "var(--font-family-heading-main, serif)", fontWeight: 400 },
  },
  shape: {
    borderRadius: 2,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          fontFamily: "var(--font-family-base, sans-serif)",
          color: baseText,
          backgroundColor: "var(--background-color-base, #fff)",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          minHeight: controlHeight,
          borderRadius: radius,
          boxShadow: "none",
          fontWeight: 700,
          textTransform: "none",
          "&:hover": { boxShadow: "none" },
        },
        contained: {
          backgroundColor: progressive,
          color: inverted,
          border: `1px solid ${progressive}`,
          "&:hover": {
            backgroundColor: progressiveHover,
            borderColor: progressiveHover,
            boxShadow: "none",
          },
          "&.Mui-disabled": {
            backgroundColor: "var(--background-color-disabled, #c8ccd1)",
            borderColor: "var(--border-color-disabled, #c8ccd1)",
            color: inverted,
          },
        },
        outlined: {
          color: baseText,
          borderColor: "var(--border-color-interactive, #72777d)",
          backgroundColor: "var(--background-color-interactive-subtle, #f8f9fa)",
          "&:hover": {
            borderColor: "var(--border-color-interactive--hover, #27292d)",
            backgroundColor: "var(--background-color-interactive-subtle--hover, #eaecf0)",
          },
          "&.Mui-disabled": {
            color: "var(--color-disabled, #a2a9b1)",
            borderColor: "var(--border-color-disabled, #c8ccd1)",
            backgroundColor: "var(--background-color-disabled-subtle, #eaecf0)",
          },
        },
        text: {
          color: progressiveText,
          "&:hover": {
            backgroundColor: "var(--background-color-progressive-subtle, #f1f4fd)",
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          color: baseText,
          borderRadius: radius,
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: radius,
          minHeight: controlHeight,
          backgroundColor: "var(--background-color-base, #fff)",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: borderBase,
          },
          "&:hover .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--border-color-interactive, #72777d)",
          },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: "var(--border-color-progressive--focus, #36c)",
            borderWidth: 1,
          },
        },
        input: {
          paddingTop: 6,
          paddingBottom: 6,
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: {
        root: {
          color: "var(--color-subtle, #54595d)",
          "&.Mui-focused": { color: progressiveText },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: radius,
          backgroundImage: "none",
        },
        outlined: {
          borderColor: borderSubtle,
        },
      },
    },
    MuiRadio: {
      styleOverrides: {
        root: { color: "var(--border-color-interactive, #72777d)" },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          color: "var(--color-progressive, #36c)",
          textDecorationColor: "currentColor",
        },
      },
    },
    MuiSlider: {
      styleOverrides: {
        root: { color: progressiveText },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: { borderRadius: radius },
      },
    },
  },
});

interface WikiThemeProviderProps {
  children: React.ReactNode;
}

const WikiThemeProvider: React.FC<WikiThemeProviderProps> = ({ children }) => {
  return (
    <ThemeProvider theme={wikiTheme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default WikiThemeProvider;
