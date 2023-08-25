import Typography from "@mui/material/Typography";
import { Checkbox, FormControlLabel, Grid, TextField } from "@mui/material";
import Button from "@mui/material/Button";
import SendIcon from "@mui/icons-material/Send";
import * as React from "react";
import Box from "@mui/material/Box";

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

  return (
    <Grid
      container
      direction={{ xs: "column-reverse", sm: "column-reverse", md: "row" }}
      alignItems={"center"}
      justifyContent={"center"}
      sx={{
        mt: { xs: 10, sm: 15, md: 20, lg: 20, xl: 20 },
        mb: { xs: 10, sm: 15, md: 20, lg: 20, xl: 20 },
        pl: { xs: 1, sm: 2, md: 0, lg: 5, xl: 15 },
        pr: { xs: 1, sm: 2, md: 0, lg: 5, xl: 15 },
      }}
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
          Amennyiben személyesen szeretnéd átvenni a megrendelt termékeket arra
          is van lehetőséged: Paste Google maps below..
        </Typography>
      </Grid>
    </Grid>
  );
}
