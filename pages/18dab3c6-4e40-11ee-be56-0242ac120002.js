import Header from "../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { defaultTheme } from "../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import OrderAdminTable from "../components/admin/OrderAdminTable";
import Typography from "@mui/material/Typography";
import Footer from "../components/Footer";
import ProductAdminTableV2 from "../components/admin/ProductAdminTableV2";
import Head from "next/head";
import { loadProducts } from "../lib/load-cms";

export default function AdminPage() {
  const [productsToDisplay, setProductsToDisplay] = useState([]);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    if (isMounted) {
      (async () => {
        const products = await loadProducts().then((data) => {
          return data;
        });
        setProductsToDisplay(products);
      })();
    }
    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <ThemeProvider theme={defaultTheme}>
      <Head>
        <title>Szarvasi Levendula Birtok</title>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/favicon.ico" />
        <meta name="robots" content="noindex,nofollow" />
      </Head>
      <Header title={"Admin felület"} />
      <Box sx={{ mt: 5, mb: 20, textAlign: "center", mr: 14, ml: 14 }}>
        <Typography variant={"h2"} sx={{ mb: 5 }}>
          Termék információk
        </Typography>
        <ProductAdminTableV2 products={productsToDisplay} />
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
