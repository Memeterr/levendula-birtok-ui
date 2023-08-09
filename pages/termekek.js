import Typography from "@mui/material/Typography";
import Head from "next/head";
import Header from "./components/header";
import Footer from "./components/footer";
import { ThemeProvider } from "@mui/material/styles";
import * as React from "react";
import { defaultTheme } from "../utils/const";

export default function Products() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Header title={"Termékek"} />

      <Footer />
    </ThemeProvider>
  );
}
