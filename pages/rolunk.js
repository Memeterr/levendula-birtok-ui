import Typography from "@mui/material/Typography";
import Header from "./components/Header";
import * as React from "react";
import Layout from "./components/Layout";

export default function About() {
  return (
    <Layout>
      <Header title={"Rólunk"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        body content
      </Typography>
    </Layout>
  );
}
