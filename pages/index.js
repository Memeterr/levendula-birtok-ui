import * as React from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import GoogleMap from "./components/GoogleMap";
import Box from "@mui/material/Box";

export default function Home() {
  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />

      {/* About us section */}
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        sx={{ mt: 10, mb: 10 }}
      >
        <GoogleMap mapWidth={550} mapHeight={400} />
      </Box>
    </Layout>
  );
}
