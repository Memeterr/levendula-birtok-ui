import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import * as React from "react";

export default function AboutUs() {
  const contents = [
    {
      id: 0,
      title: "A belvárostól alig pár km-re",
      body:
        "Szarvas belvárosától alig pár km-re található Maczó-zugban közel 7.000 m2 zártkerti művelési ágú terület van családi tulajdonban. A zártkerti ingatlanok főként kert, gyümölcsös művelési ágúak. 2017. nyarán Pannonhalmáról vásárolt francia levendula (lavandula angustifolia) tövek kerültek telepítésre két ütemben, jelenleg 1200 tő fejlődik.\n\n" +
        "A levendula szépsége, a növényben rejlő gyógyhatás illetve a belőle készíthető számtalan dekoráció, dísztárgy és édesség arra sarkallt, hogy ezt megismertessem a célközönségemmel. A felhasználásának bemutatásával, kézműves foglalkozások megtartásával lehetőséget biztosítok minden levendula imádónak, hogy a látványért illetve az érzésért ne kelljen Tihanyba vagy Pannonhalmára utaznia.\n\n" +
        "2019-ben tartottuk az első Szedd magad programunkat, majd ezt követően igyekeztünk a látogatóinknak egyre szélesebb lehetőséget teremteni, hogy még jobban megszeresse és megismerje a levendulát.",
      imgPath: "./20210629-DSC_6697.jpg",
    },
    {
      id: 1,
      title: "Folytonos fejlődés",
      body: "A fejlesztésünk második ütemében 2022 májusában 300 tő angol levendulát (Lavandula X intermedia) ültettünk. Az angol levendula több mindenben is különbözik a valódi, vagy más néven francia levendulától. Maga az egész bokor magasabb, 80-100 cm magas lesz 4-5 éves korára, az átmérője akár 1,5 m is lehet. A levelei szélesebbek és hosszabbak, színe pedig élénkebb zöldebb, ezüstösebb, mint a valódi levenduláé. A virága inkább kalász szerű, hosszabb, kúpos kinézetű, a teljes virágzásban levő bokor maga nem annyira impozánsan lila, de így is nagyon mutatós. Lényegesen több virág szedhető róla, illata hasonló a valódiéhoz, kicsit kámforosabb. Rengeteg virágot hoz, hosszabb szárral szedhető, kiváló alapanyag a kézműveskedésre, ezért döntöttünk emellett a fajta mellett. 2-3 héttel később virágzik mint a francia levendula, ezzel a szüret időszakát meg tudjuk hosszabbítani.",
      imgPath: "./levendula-birtok.jpg",
    },
    {
      id: 2,
      title: "A mi célunk",
      body:
        "Célunk, hogy minél több típusát tudjuk bemutatni a levenduláknak, bár még az elején vagyunk, de az 1500 tő 3 féle nálunk virágzó levendulabokron gyönyörűen láthatók a különbségek. A valódi levendula az ága végén egy száron csak egy virágot hoz, és az utolsó levélpár tövében 1 vagy 2 virágpárt, míg a hibrid a virágzat elött elágazik, és azon is hoz kettő (vagy néha csak 1) mellékvirágzatot. Ez csak a hibridre jellemző, és ha ezt az elágazást látjuk (még ha az egész növényen csak egy ilyen virág van!) akkor biztosra vehetjük, hogy hibriddel állunk szemben. Ez persze fajtánként változik. Valamelyiken 80 % valamelyiken csak 10% az elágazás.\n\n" +
        "A Szarvasi Levendula Birtokon szüretelt levendula felhasználásával illóolaj, szörp, illatzsákok és változatos kézműves termékek készülnek, böngéssz kedvedre!",
      imgPath: "./about-us.jpg",
    },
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
      direction={{
        xs: "column",
        sm: "column",
        md: "row",
        lg: "row",
        xl: "row",
      }}
      justifyContent={"center"}
      alignItems={"center"}
      sx={{
        mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
        mb: { xs: 10, sm: 0, md: 0, lg: 0, xl: 0 },
        pl: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
        pr: { xs: 0, sm: 0, md: 1, lg: 15, xl: 15 },
      }}
    >
      {contents.map((content) => (
        <Grid
          key={content.id}
          container
          item
          xs={12}
          sx={{ mb: { xs: 2, sm: 2, md: 2, lg: 8, xl: 8 } }}
          justifyContent={"center"}
          alignItems={"center"}
          direction={{
            xs: "column",
            sm: "column",
            md: determineEven(content.id) ? "row" : "row-reverse",
            lg: determineEven(content.id) ? "row" : "row-reverse",
            xl: determineEven(content.id) ? "row" : "row-reverse",
          }}
        >
          <Grid
            container
            item
            xs={6}
            direction={"column"}
            justifyContent={"center"}
            alignItems={"center"}
            height={{
              xs: "440px",
              sm: "450px",
              md: "310px",
              lg: "400px",
              xl: "440px",
            }} // dimensions 1623 x 1080
            width={{
              xs: "300px",
              sm: "470px",
              md: "470px",
              lg: "470px",
              xl: "470px",
            }}
            position={"relative"}
          >
            <Box
              top="0"
              left="0"
              position={"relative"}
              display={"flex"}
              alignItems={"end"}
              justifyContent={"center"}
              width="100%"
              height={{ xs: "200px", sm: "290px", md: "100%" }}
              sx={{ zIndex: 150, margin: 1 }}
            >
              <Box
                position={"absolute"}
                component="img"
                display="block"
                maxWidth="100%"
                maxHeight="100%"
                width="auto"
                height="auto"
                src={content.imgPath}
                sx={{
                  zIndex: 150,
                  pr: 2,
                  objectFit: "cover",
                  borderRadius: "30px",
                }}
              />
            </Box>
          </Grid>
          <Grid
            container
            item
            xs={6}
            direction={"column"}
            sx={{
              mt: { xs: 2, sm: 2, md: 0, lg: 0, xl: 0 },
            }}
          >
            <Grid
              container
              item
              xs={6}
              direction={"row"}
              alignItems={"center"}
              justifyContent={"center"}
            >
              <Typography
                variant={"h4"}
                sx={{
                  pb: 2,
                }}
              >
                {content.title}
              </Typography>
            </Grid>
            <Grid
              container
              item
              xs={6}
              direction={"row"}
              alignItems={"center"}
              justifyContent={"center"}
            >
              <Typography
                variant="body2"
                color="text.secondary"
                style={{
                  whiteSpace: "pre-line",
                  textJustify: "inter-word",
                  textAlign: "justify",
                }}
                sx={{ pl: 2, pr: 2 }}
              >
                {content.body}
              </Typography>
            </Grid>
          </Grid>
        </Grid>
      ))}
    </Grid>
  );
}
