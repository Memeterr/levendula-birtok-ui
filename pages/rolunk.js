import Typography from "@mui/material/Typography";
import Header from "./components/header";
import * as React from "react";
import Layout from "./components/layout";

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
