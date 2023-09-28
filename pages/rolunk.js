import Typography from "@mui/material/Typography";
import Header from "../components/Header";
import * as React from "react";
import Layout from "../components/Layout";
import AboutUs from "../components/AboutUs";
import Articles from "../components/Articles";

export default function About({ cmsData }) {
  const articles = [
    {
      id: 0,
      title: "A levendula sztori...",
      link: "https://gyakorloovi-suli.hu/2022/07/08/a-levendula-sztori/",
    },
    {
      id: 1,
      title: "Virágzik a szarvasi levendulamező, tessék menni szedni!",
      link: "https://www.newjsag.hu/2021/06/29/viragzik-a-szarvasi-levendulamezo-tessek-menni-szedni/",
    },
    {
      id: 2,
      title: "Beszélgetés Pártai Luciával",
      link: "https://www.youtube.com/watch?v=eFK7jC_qhqQ",
    },
  ];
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

  return (
    <Layout>
      <Header title={"Rólunk"} />

      <AboutUs contents={contents} />

      <Typography
        variant={"h2"}
        sx={{
          textAlign: "center",
          mt: { xs: 5, sm: 5, md: 5, lg: 10, xl: 10 },
          mb: { xs: 0, sm: 0, md: 0, lg: 0, xl: 0 },
        }}
      >
        Néhány cikk rólunk
      </Typography>
      <Articles articles={articles} />
    </Layout>
  );
}
