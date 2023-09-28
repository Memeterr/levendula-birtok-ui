import Typography from "@mui/material/Typography";
import * as React from "react";
import { useEffect, useState } from "react";
import { Card, CardActions, CardContent, CardMedia, Grid } from "@mui/material";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import {
  addToCart,
  canBuyMore,
  getCartProductDetails,
} from "../utils/ShoppingCartUtils";
import Flippy, { BackSide, FrontSide } from "react-flippy";
import NoSSR from "./NoSSR";
import ProductDetailTabs from "./ProductDetailTabs";
import SpinnerWithText from "./SpinnerWithText";

export default function ProductDisplay({ products }) {
  const [cartItems, setCartItems] = useState(
    typeof window !== "undefined" ? getCartProductDetails() : null,
  );
  const [isFlippedArr, setIsFlippedArr] = useState(
    products.map((p, index) => ({ id: p.id, isFlipped: false })),
  );
  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    setIsFlippedArr(isFlippedArr);
  }, [isFlippedArr]);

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
        {typeof products !== "undefined" && products.length > 0 ? (
          products.map((product) => (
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
              <NoSSR>
                <Flippy
                  flipOnHover={false} // default false
                  flipOnClick={false} // default false
                  isFlipped={
                    isFlippedArr.find((element) => element.id === product.id)
                      .isFlipped
                  }
                  flipDirection="vertical"
                >
                  <FrontSide style={{ padding: 0 }}>
                    <Card sx={{ maxWidth: 345 }}>
                      <CardMedia
                        component="img"
                        alt={product.name}
                        height="140"
                        image={product.img}
                      />
                      <CardContent>
                        <Box
                          display={"flex"}
                          justifyContent={"space-between"}
                          alignItems={"center"}
                          sx={{ mb: 0, minHeight: 65 }}
                        >
                          <Typography
                            gutterBottom
                            variant="h5"
                            component="div"
                            sx={{ mb: 0 }}
                          >
                            {product.name}
                          </Typography>
                          <Box
                            display={"flex"}
                            textAlign={"center"}
                            justifyContent={"center"}
                          >
                            <Typography
                              variant="body2"
                              color="text.secondary"
                              style={{ whiteSpace: "pre-line" }}
                              sx={{ pr: 0.7 }}
                            >
                              {product.quantity > 0
                                ? `Készleten\n (${product.quantity} db)`
                                : "Elfogyott"}
                            </Typography>

                            {product.quantity > 0 ? (
                              <Box
                                component="img"
                                maxWidth={"20px"}
                                maxHeight={"20px"}
                                src="./ready-stock.png"
                                alt={"Készleten"}
                              />
                            ) : (
                              <Box
                                component="img"
                                maxWidth={"20px"}
                                maxHeight={"20px"}
                                src="./out-of-stock.png"
                                alt={"Kifogyott"}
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
                        <Typography
                          sx={{ minHeight: 61 }}
                          variant="body2"
                          color="text.secondary"
                        >
                          {product.shortDescription}
                        </Typography>
                      </CardContent>
                      <CardActions>
                        <Button
                          onClick={() => {
                            if (product.quantity > 0) {
                              addToCart(product);
                              window.dispatchEvent(new Event("storage"));
                            }
                          }}
                          disabled={
                            !product.quantity > 0 || !canBuyMore(product)
                          }
                          variant="outlined"
                          color="info"
                          size="small"
                        >
                          Kosárba rakom
                        </Button>
                        <Button
                          onClick={() => {
                            let currentProduct = isFlippedArr.find(
                              (element) => element.id === product.id,
                            );
                            const productIndex =
                              isFlippedArr.indexOf(currentProduct);
                            isFlippedArr[productIndex].isFlipped =
                              !isFlippedArr[productIndex].isFlipped;
                            setIsFlipped(!isFlipped);
                          }}
                          variant="outlined"
                          color="info"
                          size="small"
                        >
                          Bővebb leírás
                        </Button>
                      </CardActions>
                    </Card>
                  </FrontSide>
                  <BackSide
                    style={{
                      padding: 0,
                      backgroundColor: "#fff",
                      borderRadius: "5px",
                    }}
                  >
                    <Card
                      sx={{
                        height: "100%",
                        maxWidth: 345,
                        position: "relative",
                      }}
                    >
                      <ProductDetailTabs product={product} />
                      <CardActions sx={{ bottom: 0, position: "absolute" }}>
                        <Button
                          onClick={() => {
                            let currentProduct = isFlippedArr.find(
                              (element) => element.id === product.id,
                            );
                            const productIndex =
                              isFlippedArr.indexOf(currentProduct);
                            isFlippedArr[productIndex].isFlipped =
                              !isFlippedArr[productIndex].isFlipped;
                            setIsFlipped(!isFlipped);
                          }}
                          variant="outlined"
                          color="info"
                          size="small"
                        >
                          Vissza
                        </Button>
                      </CardActions>
                    </Card>
                  </BackSide>
                </Flippy>
              </NoSSR>
            </Grid>
          ))
        ) : (
          <SpinnerWithText />
        )}
      </Grid>
      <a name={"rendeles"}>
        <Box id={"rendeles"}></Box>
      </a>
    </div>
  );
}
