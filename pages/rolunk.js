import Typography from "@mui/material/Typography";
import Header from "../components/Header";
import * as React from "react";
import Layout from "../components/Layout";
import AboutUs from "../components/AboutUs";
import Articles from "../components/Articles";

export default function About() {
  return (
    <Layout>
      <Header title={"Rólunk"} />

      <AboutUs />

      <Typography
        variant={"h3"}
        sx={{
          textAlign: "center",
          mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
          mb: { xs: 0, sm: 0, md: 0, lg: 0, xl: 0 },
        }}
      >
        Néhány cikk rólunk
      </Typography>
      <Articles />
    </Layout>
  );
}
