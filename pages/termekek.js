import Typography from "@mui/material/Typography";
import Header from "./components/Header";
import * as React from "react";
import Layout from "./components/Layout";

export default function Products() {
  return (
    <Layout>
      <Header title={"Termékek"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        body content
      </Typography>
    </Layout>
  );
}
