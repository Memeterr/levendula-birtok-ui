import Layout from "./Layout";
import Header from "./Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { Card, CardActions, CardContent, CardMedia, Grid } from "@mui/material";
import Button from "@mui/material/Button";

export default function ProductDisplay() {
  const products = [
    {
      id: 0,
      name: "Product #0",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 1,
      name: "Product #1",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 2,
      name: "Product #2",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 3,
      name: "Product #3",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 4,
      name: "Product #4",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
    {
      id: 5,
      name: "Product #5",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    },
  ];

  return (
    <Grid
      container
      direction={"row"}
      justifyContent={"center"}
      alignItems={"center"}
      rowSpacing={5}
      sx={{
        mt: { xs: 5, sm: 10, md: 10, lg: 10, xl: 10 },
        mb: 10,
        pl: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
        pr: { xs: 1, sm: 5, md: 10, lg: 5, xl: 20 },
      }}
    >
      {products.map((product) => (
        <Grid
          key={product.id}
          container
          item
          lg={4}
          md={6}
          xs={12}
          justifyContent={"center"}
          alignItems={"center"}
        >
          <Card sx={{ maxWidth: 345 }}>
            <CardMedia
              component="img"
              alt={product.name}
              height="140"
              image="/02.jpg"
            />
            <CardContent>
              <Typography gutterBottom variant="h5" component="div">
                {product.name}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {product.description}
              </Typography>
            </CardContent>
            <CardActions>
              <Button variant="outlined" color="info" size="small">
                Kosárba rakom
              </Button>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
  );
}
