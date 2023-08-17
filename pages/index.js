import * as React from "react";
import Layout from "./components/layout";
import Typography from "@mui/material/Typography";
import Header from "./components/header";

export default function Home() {
  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        body content
      </Typography>
    </Layout>
  );
}
