import Typography from "@mui/material/Typography";
import * as React from "react";
import { Card, CardActions, CardContent, CardMedia, Grid } from "@mui/material";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import {
  addToCart,
  canBuyMore,
  getCartProductDetails,
} from "../../utils/ShoppingCartUtils";
import { useEffect, useState } from "react";

export default function ProductDisplay({ products }) {
  const [cartItems, setCartItems] = useState(
    typeof window !== "undefined" ? getCartProductDetails() : null,
  );

  useEffect(() => {
    setCartItems(getCartProductDetails());

    const listenStorageChange = () => {
      setCartItems(getCartProductDetails());
    };
    window.addEventListener("storage", listenStorageChange);
    return () => window.removeEventListener("storage", listenStorageChange);
  }, []);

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
                  disabled={!product.inStock || !canBuyMore(product)}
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
