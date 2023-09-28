import { Grid } from "@mui/material";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import LaunchIcon from "@mui/icons-material/Launch";
import CircularProgress from "@mui/material/CircularProgress";
import * as React from "react";

export default function Articles({ articles }) {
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
        mt: { xs: 5, sm: 10, md: 10, lg: 10, xl: 10 },
        mb: { xs: 10, sm: 10, md: 5, lg: 5, xl: 5 },
        pl: { xs: 2, sm: 20, md: 10, lg: 30, xl: 50 },
        pr: { xs: 2, sm: 20, md: 10, lg: 30, xl: 50 },
        height: "auto",
      }}
    >
      {typeof articles !== "undefined" && articles.length > 0 ? (
        articles.map((article, index) => (
          <Grid
            key={index}
            container
            item
            xs={5}
            lg={3}
            direction={"column"}
            justifyContent={"space-around"}
            alignItems={"center"}
            sx={{
              position: "relative",
              minHeight: {
                xs: "200px",
                sm: "200px",
                md: "200px",
                lg: "200px",
                xl: "200px",
              },
              border: "2px solid",
              borderColor: "primary.light",
              backgroundColor: "#efe9f5",
              mt: {
                xs: determineOdd(index) ? 5 : 0,
                sm: determineOdd(index) ? 5 : 0,
                md: 0,
                lg: 0,
                xl: 0,
              },
              mb: {
                xs: determineOdd(index) ? 5 : 0,
                sm: determineOdd(index) ? 5 : 0,
                md: 10,
                lg: 10,
                xl: 10,
              },
              mr: {
                xs: 0,
                sm: 0,
                md: determineEven(index) ? 5 : 0,
                lg: determineEven(index) ? 5 : 0,
                xl: determineEven(index) ? 5 : 0,
              },
              ml: {
                xs: 0,
                sm: 0,
                md: determineEven(index) ? 5 : 0,
                lg: determineEven(index) ? 5 : 0,
                xl: determineEven(index) ? 5 : 0,
              },
            }}
          >
            <Grid
              item
              container
              xs={6}
              direction={"row"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Typography
                sx={{ zIndex: 30, textAlign: "center", pl: 1, pr: 1 }}
              >
                {article.title}
              </Typography>
            </Grid>
            <Grid
              item
              container
              xs={6}
              direction={"row"}
              justifyContent={"center"}
              alignItems={"center"}
            >
              <Button
                rel="noopener noreferrer"
                target="_blank"
                href={article.link}
                color="info"
                variant="contained"
                endIcon={<LaunchIcon />}
              >
                Megnézem
              </Button>
            </Grid>
          </Grid>
        ))
      ) : (
        <CircularProgress sx={{ mb: 5 }} />
      )}
    </Grid>
  );
}
