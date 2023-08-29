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
  const products = [
    {
      id: 0,
      path: "./06.jpg",
      name: "Product #0",
    },
    {
      id: 1,
      path: "./01.jpg",
      name: "Product #1",
    },
    {
      id: 2,
      path: "./02.jpg",
      name: "Product #2",
    },
    {
      id: 3,
      path: "./06.jpg",
      name: "Product #3",
    },
    {
      id: 4,
      path: "./05.jpg",
      name: "Product #4",
    },
    {
      id: 5,
      path: "./02.jpg",
      name: "Product #5",
    },
  ];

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
      <ProductCarousel products={products} />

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
