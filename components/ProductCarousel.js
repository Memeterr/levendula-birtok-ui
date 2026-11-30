import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import styles from "../styles/swipe.module.css";
import { CardMedia, Grid } from "@mui/material";
import Button from "@mui/material/Button";
import LaunchIcon from "@mui/icons-material/Launch";
import * as React from "react";
import SpinnerWithText from "./SpinnerWithText";
import Link from "next/link";

export default function ProductCarousel({ products }) {
  return (
    <Box
      width="100%"
      sx={{
        display: "flex",
        justifyContent: "center",
        mt: 10,
      }}
    >
      <Box
        sx={{
          zIndex: 200,
          position: "relative",
          width: "100%",
          height: {
            xs: "620px",
            sm: "570px",
            md: "600px",
            lg: "600px",
            xl: "610px",
          },
          backgroundColor: "primary.light",
          mt: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
          mb: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
        }}
      >
        <Divider
          sx={{
            position: "relative",
            zIndex: 200,
            "&::before, &::after": {
              borderColor: "#fff",
            },
            mt: 2,
            pl: 10,
            pr: 10,
          }}
        >
          <Typography variant="h3" textAlign="center" color="white">
            Termékek
          </Typography>
        </Divider>

        {typeof products !== "undefined" && products.length > 0 ? (
          <Box
            sx={{
              mt: 5,
              position: "relative",
              zIndex: 200,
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
              {products
                .filter((p) => p.isHighlighted === true)
                .map((product, index) => (
                  <SwiperSlide key={index} className={styles.customSwiperSlide}>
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
                        borderRadius={"20px"}
                        src={product.img}
                        alt={product.name}
                        sx={{
                          objectFit: "cover",
                        }}
                      />
                      <Typography
                        variant="subtitle2"
                        sx={{
                          pt: 1,
                          display: "flex",
                          justifyContent: "center",
                          width: "100%",
                          color: "white",
                        }}
                      >
                        {product.name}
                      </Typography>
                      <Typography
                        sx={{
                          pt: 1,
                          pl: 5,
                          pr: 5,
                          display: "flex",
                          justifyContent: "center",
                          width: "100%",
                          color: "white",
                          textAlign: "center",
                        }}
                      >
                        {product.shortDescription}
                      </Typography>
                    </Grid>
                  </SwiperSlide>
                ))}
            </Swiper>
            <Box
              width={"100%"}
              display={"flex"}
              justifyContent={"center"}
              sx={{ pt: 2 }}
            >
              <Button color="info" variant="contained" endIcon={<LaunchIcon />}>
                <Link href={"/termekek"} color={"inherit"}>
                  Rendelnék
                </Link>
              </Button>
            </Box>
          </Box>
        ) : (
          <Box
            width={"100%"}
            height={"100%"}
            sx={{
              zIndex: 200,
              position: "absolute",
              top: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <SpinnerWithText
              color={"secondary"}
              textColor={"white"}
              sx={{ zIndex: 200, mb: 0 }}
            />
          </Box>
        )}

        <CardMedia
          component="img"
          alt="Termék léptető háttér"
          image="./20210629-DSC_6674.jpg"
          sx={{
            position: "absolute",
            zIndex: 50,
            top: 0,
            width: "100%",
            height: "100%",
            opacity: 0.3,
          }}
        />

        <Box
          position="absolute"
          sx={{
            width: "100%",
            height: "100%",
            top: 0,
            zIndex: 150,
            backgroundColor: "black",
            opacity: 0.4,
          }}
        />
      </Box>
    </Box>
  );
}
