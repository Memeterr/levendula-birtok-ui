import Typography from "@mui/material/Typography";
import {
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";
import * as React from "react";
import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import {
  canBuyMore,
  decreaseItemQuantityInCart,
  deleteItemFromCart,
  getCartProductDetails,
  getCartProductPriceSum,
  increaseItemQuantityInCart,
} from "../utils/ShoppingCartUtils";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";
import HorizontalLinearStepper from "./Stepper";
import GoogleMap from "./GoogleMap";
import SpinnerWithText from "./SpinnerWithText";

export default function OrderForm({ instructions, products, carriers }) {
  const [cartItems, setCartItems] = useState(null);
  const [isAllowedToOrder, setIsAllowedToOrder] = useState(false);
  const [cartPriceSum, setCartPriceSum] = useState(0);
  const [isShippingChanged, setIsShippingChanged] = useState(false);
  const [selectedShippingPrice, setSelectedShippingPrice] = useState(null);
  // Carriers arrive after the first render, so the default (MPL Postapont)
  // price is read from them on every render until the user picks a carrier.
  const defaultShippingPrice =
    carriers?.find((item) => item.value === "mpl")?.price ?? null;
  const shippingPrice = isShippingChanged
    ? selectedShippingPrice
    : defaultShippingPrice;

  function findItemInCart(item) {
    return products.find((element, index) => element.id === item.id);
  }

  useEffect(() => {
    setCartItems(getCartProductDetails());
    setIsAllowedToOrder(
      getCartProductDetails() === null || getCartProductDetails().length < 1,
    );
    setCartPriceSum(getCartProductPriceSum());

    const listenStorageChange = () => {
      setCartItems(getCartProductDetails());
      setIsAllowedToOrder(
        getCartProductDetails() === null || getCartProductDetails().length < 1,
      );
      setCartPriceSum(getCartProductPriceSum());
    };
    window.addEventListener("storage", listenStorageChange);
    return () => window.removeEventListener("storage", listenStorageChange);
  }, []);

  return (
    <Grid
      container
      direction={{ xs: "column", sm: "column", md: "row" }}
      alignItems={"center"}
      justifyContent={"center"}
      sx={{
        mt: { xs: 10, sm: 10, md: 10, lg: 10, xl: 10 },
        mb: { xs: 10, sm: 15, md: 20, lg: 20, xl: 20 },
        pl: { xs: 1, sm: 2, md: 0, lg: 5, xl: 15 },
        pr: { xs: 1, sm: 2, md: 0, lg: 5, xl: 15 },
      }}
    >
      <Grid
        container
        item
        xs={12}
        md={11}
        direction={"column"}
        alignItems={"center"}
        justifyContent={"center"}
        sx={{
          height: "auto",
          pr: { xs: 0, sm: 0, md: 3, lg: 3, xl: 4.5 },
          pl: { xs: 0, sm: 0, md: 3, lg: 3, xl: 4.5 },
          mb: { xs: 0, sm: 0, md: 6, lg: 6, xl: 6 },
        }}
      >
        <Box
          sx={{
            width: "100%",
            height: "100%",
            border: "2px solid",
            borderRadius: "20px",
            borderColor: "primary.light",
            display: "flex",
            flexDirection: "column",
            pl: 1,
            pr: 1,
          }}
        >
          <Typography variant={"h4"} textAlign={"center"} sx={{ mt: 3 }}>
            Megrendelni kívánt termékek
          </Typography>

          {cartItems === null || cartItems.length < 1 ? (
            <Typography
              variant={"h5"}
              textAlign={"center"}
              sx={{ mt: 1, mb: 3 }}
            >
              Még nem raktál semmit a kosaradba. Nézz körül a fenti termékek
              között!
            </Typography>
          ) : (
            <TableContainer component={Box} sx={{ pl: 4, pr: 4, mb: 1, mt: 1 }}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>
                      <Typography variant={"subtitle2"}>Termék</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant={"subtitle2"}>Ár</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant={"subtitle2"}>Darabszám</Typography>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant={"subtitle2"}>Összesen</Typography>
                    </TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {products.length > 0 ? (
                    cartItems.map((item) => (
                      <TableRow
                        key={item.id}
                        sx={{
                          "&:last-child td, &:last-child th": { border: 0 },
                        }}
                      >
                        <TableCell component="th" scope="row">
                          <Box
                            sx={{
                              display: "flex",
                              flexDirection: { xs: "column", sm: "row" },
                              alignItems: "center",
                              justifyContent: "left",
                            }}
                            textAlign={"center"}
                          >
                            <Box
                              component="img"
                              width={"60px"}
                              src={item.imgUrl}
                              alt={item.name}
                              sx={{ mr: { xs: 0, sm: 1 } }}
                            />
                            <Typography>{item.name}</Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Typography noWrap>{item.price} Ft</Typography>
                        </TableCell>
                        <TableCell align="right">
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "right",
                            }}
                          >
                            <IconButton
                              onClick={() => {
                                increaseItemQuantityInCart(item);
                                window.dispatchEvent(new Event("storage"));
                              }}
                              disabled={!canBuyMore(findItemInCart(item))}
                              color={"primary"}
                              aria-label="delete"
                            >
                              <AddCircleOutlineRoundedIcon />
                            </IconButton>
                            <Typography noWrap textAlign={"center"}>
                              {item.quantityInCart} db
                            </Typography>
                            <IconButton
                              onClick={() => {
                                decreaseItemQuantityInCart(item);
                                window.dispatchEvent(new Event("storage"));
                              }}
                              color={"primary"}
                              aria-label="delete"
                            >
                              <RemoveCircleOutlineRoundedIcon />
                            </IconButton>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <Typography>{item.priceSum} Ft</Typography>
                        </TableCell>
                        <TableCell align="center">
                          <Typography>
                            <IconButton
                              onClick={() => {
                                deleteItemFromCart(item.id);
                                window.dispatchEvent(new Event("storage"));
                              }}
                              color={"secondary"}
                              aria-label="delete"
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Typography>
                        </TableCell>
                      </TableRow>
                    ))
                  ) : (
                    <TableRow>
                      <TableCell>
                        <SpinnerWithText />
                      </TableCell>
                    </TableRow>
                  )}
                  <TableRow>
                    <TableCell colSpan={3} rowSpan={1} />
                    <TableCell align="right">
                      <Typography>
                        Szállítási költség*:{" "}
                        {shippingPrice === null ? "–" : `${shippingPrice} Ft`}
                      </Typography>
                    </TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell colSpan={3} rowSpan={1} />
                    <TableCell align="right">
                      <Typography>
                        Végösszeg:{" "}
                        {shippingPrice === null
                          ? `${cartPriceSum} Ft + szállítás`
                          : `${cartPriceSum + shippingPrice} Ft`}
                      </Typography>
                    </TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              {!isShippingChanged ? (
                <Typography variant={"body2"}>
                  *A feltüntetett szállítási költség MPL Postapont esetén
                  értendő. Más szállítási lehetőség választható rendelés
                  leadásakor.
                </Typography>
              ) : null}
            </TableContainer>
          )}
        </Box>
      </Grid>
      <Grid
        container
        item
        xs={12}
        alignItems={"center"}
        justifyContent={"center"}
        direction={{ xs: "column-reverse", sm: "column-reverse", md: "row" }}
      >
        <Grid
          container
          item
          xs={6}
          md={5}
          direction={"column"}
          alignItems={"center"}
          sx={{
            height: "auto",
            minHeight: { md: "971px" },
            border: "2px solid",
            borderRadius: "20px",
            borderColor: "primary.light",
            mr: { xs: 0, sm: 0, md: 3, lg: 3, xl: 3 },
          }}
        >
          <Grid
            container
            item
            direction={"column"}
            alignItems={"center"}
            sx={{
              pl: { xs: 3, sm: 7, md: 7, lg: 7, xl: 7 },
              pr: { xs: 3, sm: 7, md: 7, lg: 7, xl: 7 },
            }}
          >
            <Typography
              variant={"h4"}
              sx={{ mb: 2, textAlign: "center", mt: 5 }}
            >
              Rendelés leadása
            </Typography>

            <HorizontalLinearStepper
              setShippingPrice={setSelectedShippingPrice}
              setIsShippingChanged={setIsShippingChanged}
              isAllowedToOrder={isAllowedToOrder}
              carriers={carriers}
            />
          </Grid>
        </Grid>
        <Grid
          container
          item
          xs={6}
          md={5}
          direction={"column"}
          sx={{
            height: "auto",
            minHeight: { md: "971px" },
            border: "2px solid",
            borderRadius: "20px",
            borderColor: "primary.light",
            mt: { xs: 2, sm: 2, md: 0, lg: 0, xl: 0 },
            ml: { xs: 0, sm: 0, md: 3, lg: 3, xl: 3 },
            mb: { xs: 2, sm: 2, md: 0, lg: 0, xl: 0 },
            pl: { xs: 2, sm: 2, md: 3, lg: 5, xl: 5 },
            pr: { xs: 2, sm: 2, md: 3, lg: 5, xl: 5 },
            pb: 1,
          }}
        >
          <Typography variant="h4" sx={{ mb: 2, textAlign: "center", mt: 5 }}>
            Rendelés menete
          </Typography>
          {instructions.map((instruction) => (
            <Box key={instruction.id} sx={{ mt: 3 }}>
              <Typography variant={"subtitle2"}>{instruction.step}</Typography>
              <Typography
                style={{
                  whiteSpace: "pre-line",
                  textJustify: "inter-word",
                  textAlign: "justify",
                }}
              >
                {instruction.text}
              </Typography>
            </Box>
          ))}
          <Typography
            style={{
              whiteSpace: "pre-line",
              textJustify: "inter-word",
              textAlign: "justify",
            }}
            sx={{ mt: 3, mb: 2 }}
          >
            Amennyiben személyesen szeretnéd átvenni a megrendelt termékeket
            arra is van lehetőséged. Ilyenkor kérlek a megjegyzés mezőbe írd be,
            hogy milyen időpontokban tudnál a csomagért jönni.
          </Typography>
          <Box sx={{ flex: 1 }}>
            <GoogleMap
              mapHeight={"100%"}
              mapWidth={"100%"}
              allowBackground={false}
            />
          </Box>
        </Grid>
      </Grid>
    </Grid>
  );
}
