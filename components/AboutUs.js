import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";
import SpinnerWithText from "./SpinnerWithText";

export default function AboutUs({ contents }) {
  function determineEven(key) {
    return key % 2 === 0;
  }

  function determineOdd(key) {
    return key % 2 === 1;
  }

  return (
    <Grid
      container
      direction={{
        xs: "column",
        sm: "column",
        md: "row",
        lg: "row",
        xl: "row",
      }}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
        mb: { xs: 10, sm: 0, md: 0, lg: 0, xl: 0 },
        pl: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
        pr: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
      }}
    >
      {typeof contents !== "undefined" && contents.length > 0 ? (
        contents.map((content, index) => (
          <Grid
            key={content.id}
            container
            item
            xs={12}
            sx={{ mb: { xs: 2, sm: 2, md: 2, lg: 8, xl: 8 } }}
            justifyContent={"center"}
            alignItems={"center"}
            direction={{
              xs: "column",
              sm: "column",
              md: determineEven(index) ? "row" : "row-reverse",
              lg: determineEven(index) ? "row" : "row-reverse",
              xl: determineEven(index) ? "row" : "row-reverse",
            }}
          >
            <Grid
              container
              item
              xs={6}
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={{
                xs: "440px",
                sm: "450px",
                md: "310px",
                lg: "400px",
                xl: "440px",
              }} // dimensions 1623 x 1080
              width={{
                xs: "300px",
                sm: "470px",
                md: "470px",
                lg: "470px",
                xl: "470px",
              }}
              position={"relative"}
            >
              <Box
                top="0"
                left="0"
                position={"relative"}
                display={"flex"}
                alignItems={"end"}
                justifyContent={"center"}
                width="100%"
                height={{ xs: "200px", sm: "290px", md: "100%" }}
                sx={{ zIndex: 150, margin: 1 }}
              >
                <Box
                  position={"absolute"}
                  component="img"
                  display="block"
                  maxWidth="100%"
                  maxHeight="100%"
                  width="auto"
                  height="auto"
                  src={content.imgPath}
                  alt={content.title}
                  sx={{
                    zIndex: 150,
                    pr: 2,
                    objectFit: "cover",
                    borderRadius: "30px",
                  }}
                />
              </Box>
            </Grid>
            <Grid
              container
              item
              xs={6}
              direction={"column"}
              sx={{
                mt: { xs: 2, sm: 2, md: 0, lg: 0, xl: 0 },
              }}
            >
              <Grid
                container
                item
                xs={6}
                direction={"row"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography
                  variant={"h4"}
                  sx={{
                    pb: 2,
                  }}
                >
                  {content.title}
                </Typography>
              </Grid>
              <Grid
                container
                item
                xs={6}
                direction={"row"}
                alignItems={"center"}
                justifyContent={"center"}
              >
                <Typography
                  variant="body2"
                  color="text.secondary"
                  style={{
                    whiteSpace: "pre-line",
                    textJustify: "inter-word",
                    textAlign: "justify",
                  }}
                  sx={{ pl: 2, pr: 2 }}
                >
                  {content.body}
                </Typography>
              </Grid>
            </Grid>
          </Grid>
        ))
      ) : (
        <SpinnerWithText />
      )}
    </Grid>
  );
}
