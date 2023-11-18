import { defaultTheme } from "../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Head from "next/head";
import * as React from "react";
import Footer from "./Footer";
import ResponsiveAppBar from "./Navbar";
import { Fab } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ScrollTop from "./ScrollTop";
import CookieConsent from "./CookieConsent";

export default function Layout(props) {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Szarvasi Levendula Birtok</title>
      </Head>
      <main>
        <ResponsiveAppBar />
        {props.children}
        <ScrollTop>
          <Fab size="small" aria-label="scroll back to top">
            <KeyboardArrowUpIcon />
          </Fab>
        </ScrollTop>
        <Footer />
        <CookieConsent />
      </main>
    </ThemeProvider>
  );
}
