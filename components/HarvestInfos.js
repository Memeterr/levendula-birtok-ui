import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";

export default function HarvestInfos() {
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

  const openHours = [
    { day: "Héfő", hours: "17-től 20-ig" },
    { day: "Kedd", hours: "17-től 20-ig" },
    { day: "Szerda", hours: "17-től 20-ig" },
    { day: "Csütörtök", hours: "17-től 20-ig" },
    { day: "Péntek", hours: "17-től 20-ig" },
    { day: "Szombat", hours: "10-től 19-ig" },
    { day: "Vasárnap", hours: "10-től 1ö-ig" },
  ];

  function determineEven(key) {
    return key % 2 === 0;
  }

  function determineOdd(key) {
    return key % 2 === 1;
  }

  return (
    <Grid
      container
      direction={"column"}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        mt: { xs: 10, sm: 15, md: 15, lg: 20, xl: 20 },
        mb: { xs: 0, sm: 0, md: 15, lg: 15, xl: 15 },
      }}
    >
      {harvestInfos.map((info) => (
        <Grid
          key={info.id}
          container
          item
          direction={{
            xs: "column",
            sm: "column",
            md: determineEven(info.id) ? "row" : "row-reverse",
            lg: determineEven(info.id) ? "row" : "row-reverse",
            xl: determineEven(info.id) ? "row" : "row-reverse",
          }}
          justifyContent={"center"}
          alignItems={"center"}
          sx={{
            mb: 8,
          }}
        >
          <Grid
            container
            item
            xs={4}
            direction={"column"}
            justifyContent={"center"}
            alignItems={"center"}
            sx={{
              pl: { xs: 1, sm: 1, md: 0, lg: 0, xl: 0 },
              pr: { xs: 1, sm: 1, md: 0, lg: 0, xl: 0 },
            }}
          >
            <Box
              top="0"
              left="0"
              component="img"
              height="100%"
              width="100%"
              maxHeight={"430px"}
              src={info.imgPath}
              sx={{
                borderRadius: "20px",
                objectFit: "cover",
              }}
            />
          </Grid>
          <Grid container item xs={5} direction={"column"}>
            <Typography
              variant={"h4"}
              textAlign={determineEven(info.id) ? "left" : "right"}
              sx={{
                mt: { xs: 3, sm: 3, md: 0, lg: 0, xl: 0 },
                pr: determineEven(info.id) ? 0 : 2,
                pl: determineEven(info.id) ? 2 : 0,
                color: "primary.dark",
              }}
            >
              {info.title}
            </Typography>
            <Typography
              textAlign={determineEven(info.id) ? "left" : "right"}
              sx={{
                pr: determineEven(info.id) ? 0 : 2,
                pl: determineEven(info.id) ? 2 : 0,
              }}
            >
              {info.description}
            </Typography>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
}
