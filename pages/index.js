import * as React from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import GoogleMap from "./components/GoogleMap";
import { Grid } from "@mui/material";
import ContactForm from "./components/ContactForm";

export default function Home() {
  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />

      {/* About us section */}
      <Grid
        container
        direction={{
          xs: "column",
          sm: "column",
          md: "column",
          lg: "row",
          xl: "row",
        }}
        sx={{
          mt: { xs: 5, sm: 10, md: 10, lg: 10, xl: 10 },
          mb: 10,
          pr: { xs: 1, sm: 15, md: 15, lg: 15, xl: 15 },
          pl: { xs: 1, sm: 15, md: 15, lg: 15, xl: 15 },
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
          sx={{ pl: 2, justifyContent: "center", alignItems: "center" }}
        >
          <GoogleMap mapWidth={500} mapHeight={350} />
        </Grid>
      </Grid>
    </Layout>
  );
}
