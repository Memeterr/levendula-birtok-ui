import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import Box from "@mui/material/Box";

export default function Aszf() {
  return (
    <Layout>
      <Header title={"Általános Szerződési Feltételek"} />

      <Box sx={{ ml: 3, mt: 5, mb: 5 }}>
        <Typography sx={{ mb: 2, fontWeight: "bold" }}>Hamarosan..</Typography>

        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      </Box>
    </Layout>
  );
}
