import { defaultTheme } from "../../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Head from "next/head";
import * as React from "react";
import Footer from "./footer";
import ResponsiveAppBar from "./navbar";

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
        <Footer />
      </main>
    </ThemeProvider>
  );
}
