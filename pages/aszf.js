import Layout from "../components/Layout";
import Header from "../components/Header";
import * as React from "react";
import Box from "@mui/material/Box";
import AszfComponent from "../components/AszfComponent";

export default function Aszf() {
  return (
    <Layout>
      <Header title={"Általános Szerződési Feltételek"} />

      <Box
        sx={{
          ml: { xs: 5, sm: 10, md: 20, lg: 20, xl: 30 },
          mr: { xs: 5, sm: 10, md: 20, lg: 20, xl: 30 },
          mt: 10,
          mb: 5,
        }}
      >
        <AszfComponent />
      </Box>
    </Layout>
  );
}
