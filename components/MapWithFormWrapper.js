import { Grid } from "@mui/material";
import ContactForm from "./ContactForm";
import GoogleMap from "./GoogleMap";
import * as React from "react";

export default function MapWithFormWrapper({ columnReverse = false }) {
  return (
    <Grid
      container
      direction={{
        xs: columnReverse ? "column-reverse" : "column",
        sm: columnReverse ? "column-reverse" : "column",
        md: columnReverse ? "column-reverse" : "column",
        lg: "row",
        xl: "row",
      }}
      sx={{
        mt: { xs: 5, sm: 8, md: 8, lg: 8, xl: 8 },
        mb: !columnReverse
          ? { xs: 10, sm: 10, md: 10, lg: 20, xl: 20 }
          : { xs: 0, sm: 0, md: 0, lg: 20, xl: 20 },
        pr: { xs: 1, sm: 15, md: 25, lg: 10, xl: 25 },
        pl: { xs: 1, sm: 15, md: 25, lg: 10, xl: 25 },
      }}
    >
      <Grid
        item
        container
        direction="column"
        xs={6}
        sx={{
          pr: 2,
          justifyContent: "center",
          alignItems: "center",
          mb: { xs: 10, sm: 10, md: 10, lg: 0, xl: 0 },
        }}
      >
        <ContactForm />
      </Grid>
      <Grid
        item
        container
        xs={6}
        sx={{
          pl: { xs: 0, sm: 0, md: 0, lg: 0, xl: 2 },
          mb: columnReverse ? { xs: 5, sm: 5, md: 5, lg: 0, xl: 0 } : 0,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <GoogleMap
          mapWidth={"500px"}
          mapHeight={"350px"}
          allowBackground={true}
        />
      </Grid>
    </Grid>
  );
}
