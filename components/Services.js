import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import LaunchIcon from "@mui/icons-material/Launch";
import * as React from "react";
import SpinnerWithText from "./SpinnerWithText";
import Link from "next/link";

export default function Services({ services, mb, mt }) {
  function determineEven(key) {
    return key % 2 === 0;
  }

  function determineOdd(key) {
    return key % 2 === 1;
  }

  return (
    <Grid
      container
      direction="row"
      justifyContent="center"
      alignItems="center"
      sx={{ mb: mb, mt: mt }}
    >
      {typeof services !== "undefined" && services.length > 0 ? (
        services.map((service, index) => (
          <Grid
            id={service.linkId}
            item
            container
            direction={{
              xs: "column",
              sm: "column",
              md: determineEven(index) ? "row" : "row-reverse",
              lg: determineEven(index) ? "row" : "row-reverse",
              xl: determineEven(index) ? "row" : "row-reverse",
            }}
            key={index}
            sx={{
              mt: 5,
              pl: {
                xs: 1,
                sm: 1,
                md: 1,
                lg: determineOdd(index) ? 20 : 15,
                xl: determineOdd(index) ? 20 : 15,
              },
              pr: {
                xs: 1,
                sm: 1,
                md: 1,
                lg: determineEven(index) ? 20 : 15,
                xl: determineEven(index) ? 20 : 15,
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
              sx={{ display: "relative", height: "auto" }}
            >
              <Box
                id={"serviceBody"}
                position="relative"
                display="flex"
                flexDirection="column"
                justifyContent="space-evenly"
                width={{
                  xs: "95%",
                  sm: "95%",
                  md: "80%",
                  lg: "80%",
                  xl: "80%",
                }}
                height={"100%"}
                sx={{
                  mb: { xs: 5, sm: 5, md: 0, lg: 0, xl: 0 },
                }}
              >
                <Typography variant="subtitle1" textAlign="center" width="100%">
                  {service.title}
                </Typography>
                {service.body.includes("Keress bizalommal.") ? (
                  <Box>
                    <Typography
                      component={"div"}
                      variant="body1"
                      textAlign="left"
                      style={{
                        whiteSpace: "pre-line",
                      }}
                    >
                      {service.body}
                      {/*<div dangerouslySetInnerHTML={{ __html: service.body.html }} />*/}
                    </Typography>
                    <Typography
                      color={"primary.main"}
                      sx={{ textDecoration: "underline", mt: 1 }}
                    >
                      <Link href={"/kapcsolat"} color={"inherit"}>
                        Lépj kapcsolatba velem!
                      </Link>
                    </Typography>
                  </Box>
                ) : (
                  <Typography
                    component={"div"}
                    variant="body1"
                    textAlign="left"
                    style={{
                      whiteSpace: "pre-line",
                    }}
                  >
                    {service.body}
                    {/*<div dangerouslySetInnerHTML={{ __html: service.body.html }} />*/}
                  </Typography>
                )}
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "row",
                    justifyContent: "space-between",
                  }}
                >
                  <Button
                    sx={{
                      display: service.buttonHide ? "none" : "flex",
                      width: "fit-content",
                      mt: { xs: 2, md: 0 },
                    }}
                    href={service.buttonLink}
                    color="secondary"
                    variant="contained"
                    endIcon={<LaunchIcon />}
                  >
                    {service.buttonText}
                  </Button>
                  {service.title === "Termékek vásárlása" ? (
                    <Button
                      sx={{
                        display: service.buttonHide ? "none" : "flex",
                        width: { xs: "200px", md: "fit-content" },
                        mt: { xs: 2, md: 0 },
                      }}
                      href={service.buttonLinkSecondary}
                      color="secondary"
                      variant="contained"
                      endIcon={<LaunchIcon />}
                    >
                      Egyedi terméket szeretnék!
                    </Button>
                  ) : null}
                </Box>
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
                alt={service.title}
                maxHeight={"430px"}
                sx={{
                  borderRadius: "10px",
                  objectFit: "cover",
                }}
              />
            </Grid>
          </Grid>
        ))
      ) : (
        <SpinnerWithText />
      )}
    </Grid>
  );
}
