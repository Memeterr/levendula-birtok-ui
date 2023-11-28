import Layout from "../components/Layout";
import Header from "../components/Header";
import * as React from "react";
import Box from "@mui/material/Box";
import PrivacyComponent from "../components/PrivacyComponent";

export default function PrivacyPolicy() {
  return (
    <Layout>
      <Header title={"Adatvédelmi Irányelvek"} />

      <Box
        sx={{
          ml: { xs: 5, sm: 10, md: 20, lg: 20, xl: 30 },
          mr: { xs: 5, sm: 10, md: 20, lg: 20, xl: 30 },
          mt: 10,
          mb: 5,
        }}
      >
        <PrivacyComponent />
      </Box>
    </Layout>
  );
}
