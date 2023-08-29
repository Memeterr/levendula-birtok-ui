import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";

export default function ServicesPage() {
  return (
    <Layout>
      <Header title={"Szolgáltatások"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        Hamarosan...
      </Typography>
    </Layout>
  );
}
