import { createTheme } from "@mui/material/styles";
import { responsiveFontSizes } from "@mui/material";

export let defaultTheme = createTheme({
  palette: {
    primary: {
      main: "#a88abf",
    },
    secondary: {
      main: "#624b73",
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
    h2: {
      fontFamily: "Oranienbaum",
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
  },
});
export default defaultTheme = responsiveFontSizes(defaultTheme);
