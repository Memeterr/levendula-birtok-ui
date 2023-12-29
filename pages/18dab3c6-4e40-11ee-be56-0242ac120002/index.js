import Header from "../../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { defaultTheme } from "../../utils/const";
import { ThemeProvider } from "@mui/material/styles";
import Footer from "../../components/Footer";
import Head from "next/head";
import { Grid } from "@mui/material";
import {
  loadCarriers,
  loadOrders,
  loadProductCMS,
  loadProducts,
} from "../../lib/load-cms";
import { pairProductsWithCMS } from "../../lib/utils";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

const pages = [
  {
    id: 0,
    name: "Termékek",
    description: "Termék hozzáadása/szerkesztése",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/termekek",
  },
  {
    id: 1,
    name: "Rendelések",
    description: "Rendelések nyomonkövetése",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/rendelesek",
  },
  {
    id: 2,
    name: "Szállítás",
    description: "Szállítási díjak szerkesztése",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/szallitas",
  },
  {
    id: 3,
    name: "Aratótáska árak",
    description: "Aratótáska árak szerkesztése",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/aratotaskak",
  },
  {
    id: 4,
    name: "Nyitási időpontok",
    description: "A szezonális nyitási időpontok megadása",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/nyitas",
  },
  {
    id: 5,
    name: "Kuponok",
    description: "Kuponok kezelése",
    url: "/18dab3c6-4e40-11ee-be56-0242ac120002/kuponok",
  },
];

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

      <Grid
        container
        item
        direction={"column"}
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 },
          mb: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
        }}
      >
        <Grid
          container
          direction={"row"}
          justifyContent={"center"}
          alignItems={"center"}
          rowSpacing={5}
          sx={{
            mt: { xs: 0, sm: 3, md: 3, lg: 3, xl: 3 },
            mb: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 },
            pl: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
            pr: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
          }}
        >
          {pages.map((page) => (
            <Grid
              key={page.id}
              container
              item
              lg={4}
              md={6}
              xs={12}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Paper
                elevation={3}
                sx={{
                  position: "relative",
                  width: "300px",
                  height: "200px",
                }}
              >
                <Typography
                  variant={"subtitle2"}
                  textAlign={"center"}
                  sx={{ mt: 2, mb: 1, zIndex: 1, position: "relative" }}
                >
                  {page.name}
                </Typography>
                <Typography
                  textAlign={"center"}
                  sx={{ zIndex: 1, position: "relative" }}
                >
                  {page.description}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    mt: 5,
                    zIndex: 1,
                    position: "relative",
                  }}
                >
                  <Button
                    variant={"outlined"}
                    sx={{ zIndex: 1, position: "relative" }}
                    href={page.url}
                  >
                    Ugrás ide
                  </Button>
                </Box>

                <Box
                  component="img"
                  src={"/purple_background_corners.jpg"}
                  position="absolute"
                  top={"0"}
                  left={"0"}
                  sx={{
                    objectFit: "cover",
                    opacity: 0.5,
                    width: "300px",
                    height: "200px",
                    zIndex: 0,
                  }}
                />
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Grid>

      {/*  <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>*/}
      {/*    Aratóstáska árak..*/}
      {/*  </Typography>*/}

      {/*  <Typography variant={"h2"} sx={{ mt: 15, mb: 5 }}>*/}
      {/*    Kuponok..*/}
      {/*  </Typography>*/}
      {/*</Box>*/}

      <Footer></Footer>
    </ThemeProvider>
  );
}
