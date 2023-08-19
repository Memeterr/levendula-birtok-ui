import { defaultTheme } from "../../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Head from "next/head";
import * as React from "react";
import Footer from "./Footer";
import ResponsiveAppBar from "./Navbar";
import { Fab } from "@mui/material";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";
import ScrollTop from "./ScrollTop";

export default function Layout(props) {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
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
      </main>
    </ThemeProvider>
  );
}
