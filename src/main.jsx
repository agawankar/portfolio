import React from "react";
import { createRoot } from "react-dom/client";
import { CssBaseline, ThemeProvider, createTheme } from "@mui/material";
import App from "./App";
import "./styles.css";
const theme = createTheme({
  palette: {
    mode: "light",
    background: { default: "#f3f8fc", paper: "#ffffff" },
    primary: { main: "#1e3a8a" },
    secondary: { main: "#0369a1" },
    text: { primary: "#0f172a", secondary: "#475569" },
  },
  typography: {
    fontFamily: '"Inter","Roboto","Helvetica","Arial",sans-serif',
    h1: { fontWeight: 800 },
    h2: { fontWeight: 750 },
    h3: { fontWeight: 700 },
    button: { textTransform: "none", fontWeight: 700 },
  },
  shape: { borderRadius: 16 },
});
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);
