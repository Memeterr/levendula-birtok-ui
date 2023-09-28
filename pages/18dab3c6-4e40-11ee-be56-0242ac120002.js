import Header from "../components/Header";
import * as React from "react";
import { defaultTheme } from "../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import OrderAdminTable from "../components/admin/OrderAdminTable";
import Typography from "@mui/material/Typography";
import Footer from "../components/Footer";
import ProductAdminTableV2 from "../components/admin/ProductAdminTableV2";
import Head from "next/head";

export default function AdminPage() {
  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Szarvasi Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Header title={"Admin felület"} />
      <Box sx={{ mt: 5, mb: 20, textAlign: "center", mr: 35, ml: 35 }}>
        <Typography variant={"h2"} sx={{ mb: 5 }}>
          Termék információk
        </Typography>
        <ProductAdminTableV2 />
        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Rendelés információk
        </Typography>
        <OrderAdminTable />

        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Szállítási díjak..
        </Typography>

        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Kuponok..
        </Typography>
      </Box>
      <Footer></Footer>
    </ThemeProvider>
  );
}
