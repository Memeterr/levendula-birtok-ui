import Layout from "../components/Layout";
import Header from "../components/Header";
import * as React from "react";
import GalleryTab from "../components/GalleryTab";
import Paper from "@mui/material/Paper";

export default function Gallery() {
  return (
    <Layout>
      <Header title={"Galéria"} />
      <Paper
        elevation={3}
        sx={{
          mr: { xs: 2, sm: 5, md: 15, lg: 20, xl: 20 },
          ml: { xs: 2, sm: 5, md: 15, lg: 20, xl: 20 },
          mt: 5,
          mb: 5,
        }}
      >
        <GalleryTab />
      </Paper>
    </Layout>
  );
}
