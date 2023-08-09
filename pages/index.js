import Head from "next/head";

import Footer from "./components/footer";

import { ThemeProvider } from "@mui/material/styles";
import * as React from "react";
import Header from "./components/header";
import { defaultTheme } from "../utils/const";

export default function Home() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header title={"Szarvasi Levendula Birtok"} />

      <Footer />
    </ThemeProvider>
  );
}
