import Typography from "@mui/material/Typography";
import {
  Checkbox,
  FormControlLabel,
  Grid,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import * as React from "react";
import Box from "@mui/material/Box";
import { useEffect, useState } from "react";
import {
  decreaseItemQuantityInCart,
  deleteItemFromCart,
  getCartProductDetails,
  getCartProductPriceSum,
  increaseItemQuantityInCart,
} from "../../utils/ShoppingCartUtils";
import IconButton from "@mui/material/IconButton";
import DeleteIcon from "@mui/icons-material/Delete";
import AddCircleOutlineRoundedIcon from "@mui/icons-material/AddCircleOutlineRounded";
import RemoveCircleOutlineRoundedIcon from "@mui/icons-material/RemoveCircleOutlineRounded";

export default function OrderForm() {
  const instructions = [
    {
      id: 0,
      step: "1. Lépés",
      text: "Töltsd ki a bal oldalon található megrendelő lapot. Kérlek ügyelj, a helyes kitöltésre. Kattints az „elküldöm a megrendelésem” gombra.",
    },
    {
      id: 1,
      step: "2. Lépés",
      text: "Amikor megérkezik hozzám a rendelés, felhívlak a megadott telefonszámon, és egyeztetjük a részleteket. Amennyiben véletlenül nem jó számot gépeltél be, akkor üzenet írok.",
    },
    {
      id: 2,
      step: "3. Lépés",
      text: "Egyeztetés után küldök részedre egy visszaigazolást, ami tartalmazni fogja a rendelt terméket/termékeket, a fizetendő összeget és az átutaláshoz szükséges adatokat.",
    },
    {
      id: 3,
      step: "4. Lépés",
      text: "Az összeg beérkezése után feladom részedre a csomagot, amit a FOXPOST/Easybox/MPL szállít. Díja: 5kg-ig: 1499 Ft",
    },
  ];

  const [cartItems, setCartItems] = useState(null);
  const [isAllowedToOrder, setIsAllowedToOrder] = useState(false);
  const [cartPriceSum, setCartPriceSum] = useState(0);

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
        mt: { xs: 10, sm: 10, md: 15, lg: 20, xl: 20 },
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
          <Typography variant={"h4"} textAlign={"center"} sx={{ mt: 1 }}>
            Megrendelni kívánt termékek
          </Typography>

          {cartItems === null || cartItems.length < 1 ? (
            <Typography variant={"h5"} textAlign={"center"} sx={{ mt: 1 }}>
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
                  {cartItems.map((item) => (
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
                  ))}
                  <TableRow>
                    <TableCell colSpan={3} rowSpan={1} />
                    <TableCell align="right">
                      <Typography>Végösszeg*: {cartPriceSum} Ft</Typography>
                    </TableCell>
                    <TableCell align="right"></TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <Typography variant={"body2"}>
                *A feltüntetett végösszeg csak egy becsült összeg, ami nem
                tartalmazza a szállítási költséget.
              </Typography>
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
          justifyContent={"center"}
          sx={{
            height: "900px",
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
            justifyContent={"center"}
            sx={{
              padding: 7,
            }}
          >
            <Typography variant={"h4"}>Rendelés leadása</Typography>
            <TextField
              fullWidth
              required
              margin="normal"
              id="name"
              label="Név / Cégnév"
            />
            <TextField
              required
              fullWidth
              margin="normal"
              id="email"
              label="Email cím"
            />
            <TextField
              fullWidth
              required
              margin="normal"
              id="phone"
              label="Telefonszám"
            />
            <TextField
              fullWidth
              margin="normal"
              id="taxNumber"
              label="Vállakozói adószám, ha van"
            />
            <TextField
              fullWidth
              required
              margin="normal"
              id="shippingAddress"
              label="Szállítási cím"
            />
            <TextField
              fullWidth
              margin="normal"
              id="BillingAddress"
              label="Számlázási cím"
            />
            <FormControlLabel
              required
              control={<Checkbox />}
              label="Elolvastam és elfogadom az Adatvédelmi irányelveket és az ÁSZF-et."
            />
            <Button
              sx={{ mt: 2 }}
              color="secondary"
              variant="contained"
              endIcon={<SendIcon />}
              disabled={isAllowedToOrder}
            >
              Elküldöm a megrendelésem
            </Button>
          </Grid>
        </Grid>
        <Grid
          container
          item
          xs={6}
          md={5}
          direction={"column"}
          sx={{
            height: "900px",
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
              <Typography>{instruction.text}</Typography>
            </Box>
          ))}
          <Typography sx={{ mt: 3, mb: 2 }}>
            Amennyiben személyesen szeretnéd átvenni a megrendelt termékeket
            arra is van lehetőséged: Paste Google maps below..
          </Typography>
        </Grid>
      </Grid>
    </Grid>
  );
}
