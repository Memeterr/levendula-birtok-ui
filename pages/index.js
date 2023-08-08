import Head from "next/head";

import ResponsiveAppBar from "./components/navbar";
import Footer from "./components/footer";

import { ThemeProvider, createTheme } from "@mui/material/styles";
import Box from "@mui/material/Box";
import * as React from "react";
import Typography from "@mui/material/Typography";
import { Card, CardMedia, responsiveFontSizes } from "@mui/material";

let theme = createTheme({
  palette: {
    primary: {
      main: "#a88abf",
    },
    secondary: {
      main: "#624b73",
    },
  },
});
theme = responsiveFontSizes(theme);

export default function Home() {
  return (
    <ThemeProvider theme={theme}>
      <Head>
        <title>Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <ResponsiveAppBar />

      <Card position="fixed" top="0px">
        <CardMedia
          component="img"
          alt="Contemplative Reptile"
          image="./01.jpg"
          title="Contemplative Reptile"
        />
        <Typography
          gutterBottom
          position="absolute"
          top="20%"
          width="100%"
          color="white"
          backgroundColor="none"
          sx={{
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: { xs: "h5", sm: "h4", md: "h3", lg: "h2", xl: "h1" },
          }}
        >
          Üdvözöllek a Levendula Birtokon!
        </Typography>
        <Typography
          gutterBottom
          position="absolute"
          top="35%"
          width="100%"
          color="white"
          backgroundColor="none"
          sx={{
            zIndex: 200,
            justifyContent: "center",
            display: "flex",
            typography: { xs: "h5", sm: "h4", md: "h3", lg: "h2", xl: "h1" },
          }}
        >
          🚧 Site under construction 🚧
        </Typography>
      </Card>

      <Box
        position="absolute"
        sx={{
          width: "100%",
          height: 1053,
          top: 0,
          zIndex: 150,
          backgroundColor: "primary.dark",
          opacity: 0.5,
        }}
      />

      <Footer />
    </ThemeProvider>
  );
}
