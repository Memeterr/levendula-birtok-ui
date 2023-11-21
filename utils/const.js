import { createTheme } from "@mui/material/styles";
import { responsiveFontSizes } from "@mui/material";

// export const BASE_URL = "https://localhost:8080";
export const BASE_URL = "https://api.szarvasilevendulabirtok.hu:18080";

export let defaultTheme = createTheme({
  palette: {
    primary: {
      main: "#a88abf",
      highlighted: "#dfb5ff",
    },
    secondary: {
      main: "#624b73",
    },
    info: {
      main: "#946fad",
      contrastText: "#fff",
    },
    nav: {
      main: "#fff",
    },
  },
  components: {
    MuiAppBar: {
      styleOverrides: {
        // Name of the slot
        root: {
          // Some CSS
          //opacity: 0.5,
        },
      },
    },
  },
  typography: {
    h1: {
      fontFamily: "Oranienbaum",
      fontSize: "4rem",
    },
    h2: {
      fontFamily: "Oranienbaum",
      fontSize: "3.2rem",
    },
    h3: {
      fontFamily: "Oranienbaum",
    },
    h4: {
      fontFamily: "Oranienbaum",
    },
    h5: {
      fontFamily: "Oranienbaum",
    },
    h6: {
      fontSize: "2rem",
    },
    subtitle1: {
      fontSize: "1.8rem",
    },
    subtitle2: {
      fontSize: "1.4rem",
    },
  },
});
export default defaultTheme = responsiveFontSizes(defaultTheme);
