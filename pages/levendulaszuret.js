import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import * as React from "react";
import HarvestInfos from "../components/HarvestInfos";
import Divider from "@mui/material/Divider";
import MapWithFormWrapper from "../components/MapWithFormWrapper";
import Box from "@mui/material/Box";
import { Grid } from "@mui/material";

function determineNextHarvestTime() {
  //TODO refactor into a common file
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
  const harvestInfos = [
    {
      id: 0,
      title: "Szeretettel várlak",
      description:
        "Egyéni látogatók mellett, családok, baráti társaságok, táboros csoportok jelentkezését is várjuk.\n\n" +
        "Nyitvatartás 2026 június 6.-tól július végéig:\n" +
        "• hétvégén 10:00-tól 19:00-ig\n" +
        "• hétköznap 17:00-tól 20:00-ig.\n\n" +
        "Csoportoknak bejelentkezés alapján délelőtt is!",
      imgPath: "./csoportos.jpg",
    },
    {
      id: 1,
      title: "Szedési szabályok",
      description:
        "A levendula szedéséhez helyszínen vásárolható aratótáska szükséges.\nTáskáink több méretben érhetők el:\n • kicsi (1.000 Ft),\n • közepes (2.000 Ft),\n • nagy (3.000 Ft),\n • öko (3.000 Ft).\n\nAz esetleges aktuális szedési akciókról az oldal tetején adunk tájékoztatást.\nAmennyiben nincs külön jelzés, a feltüntetett árak az érvényesek.",
      imgPath: "./06.jpg",
    },
    {
      id: 2,
      title: "Mire figyelj még",
      description:
        "A virág kizárólag éles ollóval vagy metszőollóval szedhető, amit lehetőség szerint mindenki hozzon magával. Kölcsönzésére limitáltan lehetőség van.\n\n" +
        "Fejfedő, nap elleni védekezés ajánlott, a méhecskék jelenlétére számítani kell. Csípés esetén sürgősségi ellátásra fel vagyunk készülve, azonban ha allergiás vagy a méhcsípésre, kérjük, készülj del Te is!\n\n" +
        "Rossz idő esetén a változás jogát fenntartjuk!",
      imgPath: "./pruning-shear-for-lavender.jpg",
    },
    {
      id: 3,
      title: "Kézműves termékek vásárlása",
      description:
        "Saját készítésű levendulás kézműves termékek - illatpárnák, sópárnák, hűtőmágnes, levendulával töltött állatfigurák stb. - mellett fantasztikusan finom levendulaszörp és hűsítő levendulás limonádéval is várlak.\n\n" +
        "Korlátozott mennyiségben házi levendulás eper- illetve cseresznyelekvár is vásárolható!\n\n" +
        "Figyelem! Minden látogatónk, aki 4.000 Ft felett vásárol, 1 db sorsjegyet kap ajándékba. Ha a kaparófelület alatt „AZONNALI NYEREMÉNY” feliratot talál, Ön választhat egy levendulás illatzsákot. Ha a kaparófelület alatt „ESÉLY A FŐDÍJRA” feliratot talál, sorsoláson vesz részt, ahol értékes levendulás ajándékcsomag talál gazdára. Sorsolás időpontja: 2025. augusztus 10.!",
      imgPath: "./kezmuves-termekek.jpg",
    },
    {
      id: 4,
      title: "Fotózási lehetőség a levendulásban",
      description:
        "Levendulásunk területén mobilos fényképezésre van lehetőséged az aratáskor.\n" +
        "Profi fotózásra 7500 Ft.- a helyszín díja.",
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
        {determineNextHarvestTime()}
      </Typography>

      <Grid
        container
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        sx={{
          mt: { xs: 10, sm: 15, md: 15, lg: 20, xl: 20 },
          mb: { xs: 0, sm: 0, md: 15, lg: 15, xl: 15 },
          pl: { xs: 1, sm: 1, md: 16, lg: 0, xl: 0 },
          pr: { xs: 1, sm: 1, md: 16, lg: 0, xl: 0 },
        }}
      >
        <Box
          // top="0"
          // left="0"
          component="img"
          height="100%"
          width="900px"
          // maxHeight={"430px"}
          src={"./special/special-event-header.jpg"}
          alt={"Különleges ajánlat"}
          sx={{
            borderRadius: "20px",
            objectFit: "cover",
          }}
        />
      </Grid>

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
