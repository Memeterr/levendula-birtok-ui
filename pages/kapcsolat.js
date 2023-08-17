import Typography from "@mui/material/Typography";
import Header from "./components/header";
import * as React from "react";
import Layout from "./components/layout";

export default function Contact() {
  return (
    <Layout>
      <Header title={"Kapcsolat"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        body content
      </Typography>
    </Layout>
  );
}
