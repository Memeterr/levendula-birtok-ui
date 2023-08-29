import Typography from "@mui/material/Typography";
import Header from "../components/Header";
import * as React from "react";
import Layout from "../components/Layout";
import MapWithFormWrapper from "../components/MapWithFormWrapper";

export default function Contact() {
  return (
    <Layout>
      <Header title={"Kapcsolat"} />
      <MapWithFormWrapper />
    </Layout>
  );
}
