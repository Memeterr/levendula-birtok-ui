import Header from "../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { defaultTheme } from "../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Box from "@mui/material/Box";
import OrderAdminTable from "../components/admin/order/OrderAdminTable";
import Typography from "@mui/material/Typography";
import Footer from "../components/Footer";
import ProductAdminTableV2 from "../components/admin/product/ProductAdminTableV2";
import Head from "next/head";
import {
  loadCarriers,
  loadOrders,
  loadProductCMS,
  loadProducts,
} from "../lib/load-cms";
import { pairProductsWithCMS } from "../lib/utils";
import CarrierAdminTable from "../components/admin/carrier/CarrierAdminTable";

export default function AdminPage() {
  const [productsToDisplay, setProductsToDisplay] = useState([]);
  const [orders, setOrders] = useState([]);
  const [carriers, setCarriers] = useState([]);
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

        const loadedOrders = await loadOrders();
        setOrders(loadedOrders);

        const loadedCarriers = await loadCarriers();
        setCarriers(loadedCarriers);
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
        <OrderAdminTable orders={orders} products={productsToDisplay} />

        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Szállítási módok
        </Typography>
        <CarrierAdminTable carriers={carriers} />

        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Aratóstáska árak..
        </Typography>

        <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>
          Kuponok..
        </Typography>
      </Box>
      <Footer></Footer>
    </ThemeProvider>
  );
}
