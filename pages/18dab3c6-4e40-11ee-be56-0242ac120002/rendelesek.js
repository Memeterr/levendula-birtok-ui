import { defaultTheme } from "../../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Head from "next/head";
import Header from "../../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import Link from "@mui/material/Link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import OrderAdminTable from "../../components/admin/order/OrderAdminTable";
import { loadOrders, loadProductCMS, loadProducts } from "../../lib/load-cms";
import { pairProductsWithCMS } from "../../lib/utils";
import Alert from "@mui/material/Alert";

export default function AdminPageOrders() {
  const [productsToDisplay, setProductsToDisplay] = useState([]);
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    if (isMounted.current) {
      (async () => {
        const [cmsData, products, loadedOrders] = await Promise.all([
          loadProductCMS(),
          loadProducts(),
          loadOrders(),
        ]);
        let matchingProducts = pairProductsWithCMS(cmsData.products, products);
        const finalProducts =
          matchingProducts.length > 0 ? matchingProducts : [];
        if (isMounted.current) {
          setProductsToDisplay(finalProducts);
          setOrders(loadedOrders);
        }
      })().catch(() => {
        if (isMounted.current) {
          setError("A rendelések betöltése nem sikerült.");
        }
      });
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
      <Header title={"Admin felület"} subtitle={"Rendelések"} />

      <Box sx={{ mt: 5, mb: 2, mr: 14, ml: 14, width: "fit-content" }}>
        <Link
          href={"/18dab3c6-4e40-11ee-be56-0242ac120002"}
          sx={{ display: "flex", alignItems: "center" }}
        >
          <ArrowBackIcon />
          <Box sx={{ ml: 1 }}>Vissza</Box>
        </Link>
      </Box>

      <Box sx={{ mb: 20, textAlign: "center", mr: 14, ml: 14 }}>
        <Typography variant={"h2"} sx={{ mb: 5 }}>
          Rendelés információk
        </Typography>
        {error ? (
          <Alert severity="error">{error}</Alert>
        ) : (
          <OrderAdminTable orders={orders} products={productsToDisplay} />
        )}
      </Box>

      <Footer></Footer>
    </ThemeProvider>
  );
}
