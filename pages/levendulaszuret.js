import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import HarvestInfos from "../components/HarvestInfos";
import Divider from "@mui/material/Divider";
import MapWithFormWrapper from "../components/MapWithFormWrapper";

function determineNextHarvestTime() {
  // current month is 5 (june) or 6 (july)
  const currentMonth = new Date().getMonth();
  if (currentMonth <= 4) {
    return `Legközelebb ${new Date().getFullYear()}. júniusban újra indul a LEVENDULASZÜRET!`;
  } else if (currentMonth >= 7) {
    return `Legközelebb ${
      new Date().getFullYear() + 1
    }. júniusban újra indul a LEVENDULASZÜRET!`;
  }
  return null;
}

export default function LavenderHarvest() {
  return (
    <Layout>
      <Header title={"Levendulaszüret"} />

      <Typography
        variant="h2"
        textAlign="center"
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 12, xl: 12 },
          mb: { xs: 0, sm: 0, md: 0, lg: 5, xl: 5 },
          color: "primary.dark",
        }}
      >
        Vidd haza Te is a nyár illatát!
      </Typography>
      <Typography
        variant="h3"
        textAlign="center"
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 },
          mb: { xs: 0, sm: 0, md: 0, lg: 5, xl: 5 },
        }}
      >
        {determineNextHarvestTime()}
      </Typography>

      <HarvestInfos />

      <Divider
        sx={{
          "&::before, &::after": {
            borderColor: "#000",
          },
          pl: { xs: 1, sm: 5, md: 15, lg: 20, xl: 40 },
          pr: { xs: 1, sm: 5, md: 15, lg: 20, xl: 40 },
        }}
      >
        <Typography variant="h3" textAlign="center" color="black">
          Helyszín
        </Typography>
      </Divider>
      <Typography
        variant={"h4"}
        textAlign={"center"}
        sx={{
          mb: { xs: 5, sm: 5, md: 10, lg: 10, xl: 10 },
          mt: { xs: 1, sm: 2, md: 2, lg: 2, xl: 2 },
          pl: { xs: 1, sm: 5, md: 15, lg: 20, xl: 40 },
          pr: { xs: 1, sm: 5, md: 15, lg: 20, xl: 40 },
        }}
      >
        Megközelíthető: autóval, kerékpárral. A helyszínen korlátozott számban
        parkoló és biciklitároló is biztosított.
      </Typography>
      <MapWithFormWrapper columnReverse={true} />
    </Layout>
  );
}
