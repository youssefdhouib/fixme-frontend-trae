import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",

    primary: {
      main: "#0A3D62",        // deep smart-city blue
      light: "#1B5E81",
      dark: "#06273F",
      contrastText: "#FFFFFF",
    },

    secondary: {
      main: "#0ABDE3",        // cyan (tech)
      light: "#4DDCF2",
      dark: "#067A96",
      contrastText: "#FFFFFF",
    },

    accent: {
      main: "#F39C12",        // electric orange lightning
    },

    background: {
      default: "#F7FBFF",     // clean light blue background
      paper: "#FFFFFF",
    },

    text: {
      primary: "#0A3D62",
      secondary: "#4A6FA5",
    },
  },

  typography: {
    fontFamily: '"Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, color: "#0A3D62" },
    h2: { fontWeight: 600, color: "#0A3D62" },
    h3: { fontWeight: 600 },
    body1: { fontSize: "1rem", color: "#4A6FA5" },
  },

  shape: {
    borderRadius: 12,
  },

  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          
          boxShadow: "0 4px 20px rgba(0, 0, 0, 0.08)",
        },
      },
    },

    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          textTransform: "none",
          fontWeight: 600,
        },
      },
    },
  },
});

export default theme;
