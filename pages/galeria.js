import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import { loadProductCMS } from "../lib/load-cms";

export async function getStaticProps() {
  const cmsData = await loadProductCMS();
  return {
    props: {
      cmsData,
    },
  };
}

export default function Gallery({ cmsData }) {
  return (
    <Layout>
      <Header title={"Galéria"} />
      <Typography sx={{ mt: "200px", mb: "200px", textAlign: "center" }}>
        Hamarosan...
      </Typography>
    </Layout>
  );
}
