import * as React from "react";
import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import Services from "../components/Services";
import "swiper/css";
import "swiper/css/navigation";
import ProductCarousel from "../components/ProductCarousel";
import MapWithFormWrapper from "../components/MapWithFormWrapper";
import { createBucketClient } from "@cosmicjs/sdk";

export default function Home() {
  const cosmic = createBucketClient({
    bucketSlug: "szarvasi-levendula-birtok-production",
    readKey: "IuzQI8kOj9IGAfa52hu5gTR5qczFtg975eL1wYFcfHrFVzu6kx",
  });

  async function test() {
    return cosmic.objects.findOne({
      type: "services",
      slug: "teszt-title",
    });
  }

  //test().then((item) => console.log(item));

  const services = [
    {
      id: 0,
      title: "Levendulaszüret",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      buttonText: "Érdekel",
      buttonHidden: false,
      imgPath: "./levendula-birtok.jpg",
    },
    {
      id: 1,
      title: "Családi nap",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      buttonText: "Érdekel",
      buttonHidden: false,
      imgPath: "./csaladinap.jpg",
    },
    {
      id: 2,
      title: "Termékek vásárlása",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      buttonText: "Érdekel",
      buttonHidden: false,
      imgPath: "./kezmuves-termekek.jpg",
    },
    {
      id: 3,
      title: "Kézműves foglalkozások",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      buttonText: "Érdekel",
      buttonHidden: false,
      imgPath: "./kezmuves-buzogany.jpg",
    },
    {
      id: 4,
      title: "Ugrálóvár",
      body: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      buttonText: "Érdekel",
      buttonHidden: false,
      imgPath: "./ugralovar.jpg",
    },
  ];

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
      <Services
        services={services}
        sx={{ mb: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 } }}
      />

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
