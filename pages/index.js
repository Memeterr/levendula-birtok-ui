import * as React from "react";
import Layout from "../components/Layout";
import Header from "../components/Header";
import GoogleMap from "../components/GoogleMap";
import { Grid } from "@mui/material";
import ContactForm from "../components/ContactForm";
import Typography from "@mui/material/Typography";
import Services from "../components/Services";
import "swiper/css";
import "swiper/css/navigation";
import ProductCarousel from "../components/ProductCarousel";
import MapWithFormWrapper from "../components/MapWithFormWrapper";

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
      <MapWithFormWrapper />
    </Layout>
  );
}
