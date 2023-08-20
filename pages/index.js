import * as React from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import GoogleMap from "./components/GoogleMap";
import { Grid } from "@mui/material";
import ContactForm from "./components/ContactForm";
import Typography from "@mui/material/Typography";
import Services from "./components/Services";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import styles from "../styles/swipe.module.css";
import LaunchIcon from "@mui/icons-material/Launch";
import Button from "@mui/material/Button";

export default function Home() {
  const products = [
    {
      id: 0,
      path: "./placeholder.png",
      name: "Product #0",
      description: "Few words about this product",
    },
    {
      id: 1,
      path: "./placeholder.png",
      name: "Product #1",
      description: "Few words about this product",
    },
    {
      id: 2,
      path: "./placeholder.png",
      name: "Product #2",
      description: "Few words about this product",
    },
    {
      id: 3,
      path: "./placeholder.png",
      name: "Product #3",
      description: "Few words about this product",
    },
    {
      id: 4,
      path: "./placeholder.png",
      name: "Product #4",
      description: "Few words about this product",
    },
    {
      id: 5,
      path: "./placeholder.png",
      name: "Product #5",
      description: "Few words about this product",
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
      <Box
        width="100%"
        sx={{ display: "flex", justifyContent: "center", mt: 10 }}
      >
        <Box
          sx={{
            width: "100%",
            height: "600px",
            backgroundColor: "primary.light",
            mt: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
            mb: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
          }}
        >
          <Divider sx={{ mt: 2, pl: 10, pr: 10 }}>
            <Typography variant="h3" textAlign="center">
              Termékek
            </Typography>
          </Divider>

          <Box
            sx={{
              mt: 5,
            }}
          >
            <Swiper
              modules={[Navigation, Pagination]}
              navigation
              spaceBetween={10}
              pagination={{ clickable: true }}
              scrollbar={{ draggable: true }}
              breakpoints={{
                1536: {
                  slidesPerView: 3,
                  spaceBetween: 40,
                },
                1024: {
                  slidesPerView: 2,
                  spaceBetween: 30,
                },
                640: {
                  slidesPerView: 1,
                  spaceBetween: 20,
                },
                320: {
                  slidesPerView: 1,
                  spaceBetween: 10,
                },
              }}
              loop={true}
            >
              {products.map((product) => (
                <SwiperSlide
                  key={product.id}
                  className={styles.customSwiperSlide}
                >
                  <Grid
                    container
                    sx={{
                      display: "flex",
                      direction: "column",
                      justifyContent: "center",
                    }}
                  >
                    <Box
                      component="img"
                      height="300px"
                      width="400px"
                      src={product.path}
                    />
                    <Typography
                      sx={{
                        pt: 1,
                        display: "flex",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {product.name}
                    </Typography>
                    <Typography
                      sx={{
                        pt: 1,
                        display: "flex",
                        justifyContent: "center",
                        width: "100%",
                      }}
                    >
                      {product.description}
                    </Typography>
                    <Box
                      width={"100%"}
                      display={"flex"}
                      justifyContent={"center"}
                      sx={{ pt: 2 }}
                    >
                      <Button
                        color="secondary"
                        variant="contained"
                        endIcon={<LaunchIcon />}
                      >
                        Részletek
                      </Button>
                    </Box>
                  </Grid>
                </SwiperSlide>
              ))}
            </Swiper>
          </Box>
        </Box>
      </Box>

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
          pr: { xs: 1, sm: 15, md: 15, lg: 15, xl: 15 },
          pl: { xs: 1, sm: 15, md: 15, lg: 15, xl: 15 },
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
            pl: { xs: 0, sm: 0, md: 0, lg: 2, xl: 2 },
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
