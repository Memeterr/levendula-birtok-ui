import Typography from "@mui/material/Typography";
import * as React from "react";
import { Card, CardActions, CardContent, CardMedia, Grid } from "@mui/material";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import { addToCart } from "../../utils/ShoppingCartUtils";

export default function ProductDisplay() {
  const products = [
    {
      id: 0,
      name: "Product #0",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 2,
      price: 1400,
    },
    {
      id: 1,
      name: "Product #1",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 5,
      price: 500,
    },
    {
      id: 2,
      name: "Product #2",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1000,
    },
    {
      id: 3,
      name: "Product #3",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1500,
    },
    {
      id: 4,
      name: "Product #4",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 6,
      price: 2000,
    },
    {
      id: 5,
      name: "Product #5",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 2,
      price: 600,
    },
  ];

  return (
    <div>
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
                image={product.imgUrl}
              />
              <CardContent>
                <Box
                  display={"flex"}
                  justifyContent={"space-between"}
                  alignItems={"center"}
                  sx={{ mb: 0 }}
                >
                  <Typography
                    gutterBottom
                    variant="h5"
                    component="div"
                    sx={{ mb: 0 }}
                  >
                    {product.name}
                  </Typography>
                  <Box display={"flex"} textAlign={"center"}>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ pr: 0.7 }}
                    >
                      {product.inStock
                        ? `Készleten (${product.quantity} db)`
                        : "Elfogyott"}
                    </Typography>
                    {product.inStock ? (
                      <Box
                        component="img"
                        width={"20px"}
                        src="./ready-stock.png"
                      />
                    ) : (
                      <Box
                        component="img"
                        width={"20px"}
                        src="./out-of-stock.png"
                      />
                    )}
                  </Box>
                </Box>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{ mb: 2 }}
                >
                  {product.price} Ft
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {product.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button
                  onClick={() => {
                    if (product.inStock) {
                      addToCart(product);
                      window.dispatchEvent(new Event("storage"));
                    }
                  }}
                  disabled={!product.inStock}
                  variant="outlined"
                  color="info"
                  size="small"
                >
                  Kosárba rakom
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
      <a name={"rendeles"}>
        <Box id={"rendeles"}></Box>
      </a>
    </div>
  );
}
