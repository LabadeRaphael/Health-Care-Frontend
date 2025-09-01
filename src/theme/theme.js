import { createTheme } from "@mui/material/styles";

const  theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#2E7D32", // deep green
      light: "#4CAF50", // softer green
      dark: "#1B5E20", // very deep green
      contrastText: "#fff",
    },
    secondary: {
      main: "#4E342E", // dark chocolate
      light: "#6D4C41",
      dark: "#3E2723",
      contrastText: "#fff",
    },
    background: {
      default: "#FFFBEA", // cream background
      paper: "#FFFCF2",   // lighter cream for cards
    },
    text: {
      primary: "#3E2723", // chocolate for headers
      secondary: "#5C4033", // lighter chocolate
    },
    success: {
      main: "#2E7D32",
    },
    warning: {
      main: "#FFB300", // amber
    },
    info: {
      main: "#0288D1", // teal blue
    },
    error: {
      main: "#D32F2F",
    },
  },
  typography: {
    fontFamily: "Inter, Roboto, sans-serif",
    h1: { fontWeight: 700, fontSize: "2.8rem", color: "#3E2723" },
    h2: { fontWeight: 600, fontSize: "2.2rem", color: "#3E2723" },
    body1: { fontSize: "1rem", lineHeight: 1.6 },
    button: { textTransform: "none", fontWeight: 600 },
  },
//   shape: {
//     borderRadius: 16, // smoother rounded corners
//   },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: "10px 22px",
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          padding: "1.5rem",
          boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
        },
      },
    },
  },
});

export default theme;

