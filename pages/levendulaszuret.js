import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import HarvestInfos from "../components/HarvestInfos";
import Divider from "@mui/material/Divider";
import MapWithFormWrapper from "../components/MapWithFormWrapper";

export function getStaticProps() {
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
  const harvestTime = determineNextHarvestTime();
  return {
    props: {
      harvestTime,
    },
  };
}

export default function LavenderHarvest({ harvestTime }) {
  const harvestInfos = [
    {
      id: 0,
      title: "Szeretettel várlak",
      description:
        "Egyéni látogatók mellett, családok, baráti társaságok, táboros csoportok jelentkezését is várom. Nyitvatartás: 2024-ben újra!",
      imgPath: "./csoportos.jpg",
    },
    {
      id: 1,
      title: "Szedési szabályok",
      description:
        "A levendulát a helyszínen vásárolt papír aratótáskába lehet szedni, melynek ára: kicsi - 500 Ft, közepes - 1.000 Ft, nagy - 2.000 Ft.",
      imgPath: "./06.jpg",
    },
    {
      id: 2,
      title: "Mire figyelj még",
      description:
        "A virág kizárólag éles ollóval vagy metszőollóval szedhető, amit lehetőség szerint mindenki hozzon magával. Kölcsönzésére limitáltan van lehetőség. Napsütés elleni védelemről gondoskodj! Rossz idő esetén a változás jogát fenntartjuk!",
      imgPath: "./pruning-shear-for-lavender.jpg",
    },
    {
      id: 3,
      title: "Kézműves termékek vásárlása",
      description:
        "Saját készítésű levendulás kézműves termékek - illatpárnák, illatkő, hűtőmágnes, levendulával töltött állatfigurák stb. - mellett fantasztikusan finom levendulaszörp és hűsítő levendulás limonádéval is várlak.",
      imgPath: "./kezmuves-termekek.jpg",
    },
    {
      id: 4,
      title: "Fotózási lehetőség a levendulásban",
      description:
        "Levendulásunk területén mobilos fényképezésre van lehetőséged az aratáskor. Profi fotózásra 7500 Ft.- a helyszín díja.",
      imgPath: "./IMG_5169.jpg",
    },
  ];

  return (
    <Layout>
      <Header title={"Levendulaszüret"} />
      <div id={"szuret"}></div>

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
        {harvestTime}
      </Typography>

      <HarvestInfos harvestInfos={harvestInfos} />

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
