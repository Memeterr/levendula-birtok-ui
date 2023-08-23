import * as React from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import GoogleMap from "./components/GoogleMap";
import { Grid } from "@mui/material";
import ContactForm from "./components/ContactForm";
import Typography from "@mui/material/Typography";
import Services from "./components/Services";
import "swiper/css";
import "swiper/css/navigation";
import ProductCarousel from "./components/ProductCarousel";

export default function Home() {
  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />

      {/* Programs and services */}
      <Typography
        variant="h3"
        textAlign="center"
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
          mb: { xs: 0, sm: 0, md: 0, lg: 5, xl: 5 },
        }}
      >
        Programok, szolgáltatások
      </Typography>
      <Services sx={{ mb: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 } }} />

      {/* Products display */}
      <ProductCarousel />

      {/* About us section */}
      <Typography
        variant="h3"
        textAlign="center"
        sx={{ mt: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 } }}
      >
        Kapcsolat
      </Typography>
      <Grid
        container
        direction={{
          xs: "column",
          sm: "column",
          md: "column",
          lg: "row",
          xl: "row",
        }}
        sx={{
          mt: { xs: 5, sm: 8, md: 8, lg: 8, xl: 8 },
          mb: { xs: 10, sm: 10, md: 10, lg: 20, xl: 20 },
          pr: { xs: 1, sm: 15, md: 25, lg: 10, xl: 25 },
          pl: { xs: 1, sm: 15, md: 25, lg: 10, xl: 25 },
        }}
      >
        <Grid
          item
          container
          direction="column"
          xs={6}
          sx={{
            pr: 2,
            justifyContent: "center",
            alignItems: "center",
            mb: { xs: 10, sm: 10, md: 10, lg: 0, xl: 0 },
          }}
        >
          <ContactForm />
        </Grid>
        <Grid
          item
          container
          xs={6}
          sx={{
            pl: { xs: 0, sm: 0, md: 0, lg: 0, xl: 2 },
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <GoogleMap mapWidth={500} mapHeight={350} />
        </Grid>
      </Grid>
    </Layout>
  );
}
