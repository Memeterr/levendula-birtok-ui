import { defaultTheme } from "../../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Head from "next/head";
import Header from "../../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Footer from "../../components/Footer";
import ProductAdminTableV2 from "../../components/admin/product/ProductAdminTableV2";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import { loadProductCMS, loadProducts } from "../../lib/load-cms";
import { pairProductsWithCMS } from "../../lib/utils";
import Link from "@mui/material/Link";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function AdminPageProducts() {
  const [productsToDisplay, setProductsToDisplay] = useState([]);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    if (isMounted) {
      (async () => {
        const cmsData = await loadProductCMS();
        const products = await loadProducts().then((data) => {
          return data;
        });
        let matchingProducts = pairProductsWithCMS(cmsData.products, products);
        const finalProducts =
          matchingProducts.length > 0 ? matchingProducts : [];
        setProductsToDisplay(finalProducts);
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
      <Header title={"Admin felület"} subtitle={"Termékek"} />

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
          Termék információk
        </Typography>
        <ProductAdminTableV2 products={productsToDisplay} />
      </Box>

      <Footer></Footer>
    </ThemeProvider>
  );
}
