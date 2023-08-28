import { Grid } from "@mui/material";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import LaunchIcon from "@mui/icons-material/Launch";
import * as React from "react";

export default function Articles() {
  const articles = [
    {
      id: 0,
      title: "A levendula sztori...",
      link: "https://gyakorloovi-suli.hu/2022/07/08/a-levendula-sztori/",
    },
    {
      id: 1,
      title: "Virágzik a szarvasi levendulamező, tessék menni szedni!",
      link: "https://www.newjsag.hu/2021/06/29/viragzik-a-szarvasi-levendulamezo-tessek-menni-szedni/",
    },
    {
      id: 2,
      title: "Beszélgetés Pártai Luciával",
      link: "https://www.youtube.com/watch?v=eFK7jC_qhqQ",
    },
  ];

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
      {articles.map((article) => (
        <Grid
          key={article.id}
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
            mt: {
              xs: determineOdd(article.id) ? 5 : 0,
              sm: determineOdd(article.id) ? 5 : 0,
              md: 0,
              lg: 0,
              xl: 0,
            },
            mb: {
              xs: determineOdd(article.id) ? 5 : 0,
              sm: determineOdd(article.id) ? 5 : 0,
              md: 10,
              lg: 10,
              xl: 10,
            },
            mr: {
              xs: 0,
              sm: 0,
              md: determineEven(article.id) ? 5 : 0,
              lg: determineEven(article.id) ? 5 : 0,
              xl: determineEven(article.id) ? 5 : 0,
            },
            ml: {
              xs: 0,
              sm: 0,
              md: determineEven(article.id) ? 5 : 0,
              lg: determineEven(article.id) ? 5 : 0,
              xl: determineEven(article.id) ? 5 : 0,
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
            <Typography sx={{ zIndex: 30, textAlign: "center", pl: 1, pr: 1 }}>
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
      ))}
    </Grid>
  );
}
