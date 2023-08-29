import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import LaunchIcon from "@mui/icons-material/Launch";
import * as React from "react";

export default function Services() {
  const services = [
    {
      id: 0,
      name: "Levendula Szüret",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      imgPath: "./06.jpg",
    },
    {
      id: 1,
      name: "Családi nap",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      imgPath: "./csaladinap.jpg",
    },
    {
      id: 2,
      name: "Termékek vásárlása",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      imgPath: "./kezmuves-termekek.jpg",
    },
    {
      id: 3,
      name: "Kézműves foglalkozások",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      imgPath: "./kezmuves.jpg",
    },
    {
      id: 4,
      name: "Ugrálóvár",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      imgPath: "./ugralo.jpg",
    },
  ];

  function determineEven(key) {
    return key % 2 === 0;
  }

  function determineOdd(key) {
    return key % 2 === 1;
  }

  return (
    <Grid container direction="row" justifyContent="center" alignItems="center">
      {services.map((service) => (
        <Grid
          item
          container
          direction={{
            xs: "column",
            sm: "column",
            md: determineEven(service.id) ? "row" : "row-reverse",
            lg: determineEven(service.id) ? "row" : "row-reverse",
            xl: determineEven(service.id) ? "row" : "row-reverse",
          }}
          key={service.id}
          sx={{
            mt: 5,
            pl: {
              xs: 1,
              sm: 1,
              md: 1,
              lg: determineOdd(service.id) ? 20 : 15,
              xl: determineOdd(service.id) ? 20 : 15,
            },
            pr: {
              xs: 1,
              sm: 1,
              md: 1,
              lg: determineEven(service.id) ? 20 : 15,
              xl: determineEven(service.id) ? 20 : 15,
            },
          }}
        >
          <Grid
            item
            container
            xs={6}
            direction="column"
            justifyContent="center"
            alignItems="center"
          >
            <Box
              position="relative"
              display="flex"
              flexDirection="column"
              justifyContent="center"
              width={{ xs: "95%", sm: "95%", md: "80%", lg: "80%", xl: "80%" }}
              height={{
                xs: "300px",
                sm: "300px",
                md: "300px",
                lg: "80%",
                xl: "80%",
              }}
              sx={{
                mb: { xs: 5, sm: 5, md: 0, lg: 0, xl: 0 },
              }}
            >
              <Typography
                variant="subtitle1"
                textAlign="center"
                width="100%"
                sx={{
                  position: "absolute",
                  top: 0,
                  mt: 3,
                }}
              >
                {service.name}
              </Typography>
              <Typography variant="body1" textAlign="left">
                {service.description}
              </Typography>
              <Button
                sx={{
                  position: "absolute",
                  bottom: 0, //{ xs: 2, sm: 2, md: 5, lg: 0, xl: 0 },
                }}
                color="secondary"
                variant="contained"
                endIcon={<LaunchIcon />}
              >
                Érdekel
              </Button>
            </Box>
          </Grid>
          <Grid
            item
            container
            xs={6}
            direction="row"
            justifyContent="center"
            alignItems="center"
          >
            <Box
              top="0"
              left="0"
              component="img"
              height="100%"
              width="100%"
              src={service.imgPath}
              maxHeight={"430px"}
              sx={{
                borderRadius: "10px",
                objectFit: "cover",
              }}
            />
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
}
