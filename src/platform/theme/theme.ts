import { createTheme } from "@mui/material/styles";

const neonCyan = "#62F5D0";
const neonViolet = "#A78BFA";

export const appTheme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: neonCyan,
      light: "#A4FFE9",
      dark: "#26CDA7",
      contrastText: "#06130F",
    },
    secondary: {
      main: neonViolet,
      light: "#C6B4FF",
      dark: "#805CE0",
    },
    background: {
      default: "#090D14",
      paper: "#111824",
    },
    text: {
      primary: "#F3F7FA",
      secondary: "#98A6B8",
    },
    divider: "rgba(174, 193, 214, 0.12)",
    success: {
      main: "#63E6A5",
    },
    warning: {
      main: "#FFC46B",
    },
    error: {
      main: "#FF718D",
    },
  },
  shape: {
    borderRadius: 14,
  },
  typography: {
    fontFamily: ["Inter", "Roboto", "Arial", "sans-serif"].join(","),
    h1: { fontWeight: 700, letterSpacing: "-0.045em" },
    h2: { fontWeight: 700, letterSpacing: "-0.04em" },
    h3: { fontWeight: 650, letterSpacing: "-0.03em" },
    h4: { fontWeight: 650, letterSpacing: "-0.025em" },
    h5: { fontWeight: 650, letterSpacing: "-0.02em" },
    button: { textTransform: "none", fontWeight: 650 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "html, body, #root": {
          minHeight: "100%",
        },
        body: {
          backgroundImage:
            "radial-gradient(ellipse at 12% 0%, rgba(98,245,208,0.07), transparent 34%), radial-gradient(ellipse at 88% 8%, rgba(167,139,250,0.06), transparent 30%)",
          backgroundAttachment: "fixed",
        },
        "*::selection": {
          backgroundColor: "rgba(98,245,208,0.28)",
        },
        "@media (prefers-reduced-motion: reduce)": {
          "*, *::before, *::after": {
            animationDuration: "0.01ms !important",
            transitionDuration: "0.01ms !important",
            scrollBehavior: "auto !important",
          },
        },
        "::-webkit-scrollbar": {
          width: 10,
          height: 10,
        },
        "::-webkit-scrollbar-thumb": {
          background: "rgba(152,166,184,0.24)",
          borderRadius: 10,
          border: "2px solid #090D14",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid rgba(174,193,214,0.12)",
          backgroundColor: "rgba(17,24,36,0.88)",
          transition:
            "border-color 160ms ease, transform 160ms ease, box-shadow 160ms ease",
          "&:hover": {
            borderColor: "rgba(98,245,208,0.30)",
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          "&.MuiButton-containedPrimary": {
            boxShadow: "0 0 18px rgba(98,245,208,0.16)",
            "&:hover": {
              boxShadow: "0 0 24px rgba(98,245,208,0.24)",
            },
          },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
            borderColor: neonCyan,
            boxShadow: "0 0 0 3px rgba(98,245,208,0.09)",
          },
        },
      },
    },
  },
});
