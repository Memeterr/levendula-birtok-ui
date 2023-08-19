import * as React from "react";
import Layout from "./components/Layout";
import Header from "./components/Header";
import { Wrapper } from "@googlemaps/react-wrapper";
import GoogleMap from "./components/GoogleMap";
import Box from "@mui/material/Box";

export default function Home() {
  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />

      <Box display="flex" justifyContent="center" alignItems="center">
        <Wrapper
          apiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}
          sx={{ width: "500px" }}
        >
          <GoogleMap
            center={{ lat: 46.85691698696467, lng: 20.533082011913013 }}
            zoom={16}
          />
        </Wrapper>
      </Box>
    </Layout>
  );
}
