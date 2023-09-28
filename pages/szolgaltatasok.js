import Layout from "../components/Layout";
import Header from "../components/Header";
import * as React from "react";
import MapWithFormWrapper from "../components/MapWithFormWrapper";
import Services from "../components/Services";
import Typography from "@mui/material/Typography";

export default function ServicesPage() {
  const services = [
    {
      id: 0,
      linkId: "levendulaszuret",
      title: '"Szedd magad" levendulaszüret',
      body:
        "Évente egyszer két hónapig van lehetőség a szüretre. Legközelebb: $date$\n" +
        "A levendulát a helyszínen vásárolt papír aratótáskába lehet szedni, melynek ára: x Ft.\n" +
        "Külön oldalon tudsz tájékozódni a részletekről.",
      buttonText: "Megnézem a részleteket",
      buttonLink: "/levendulaszuret",
      buttonHide: false,
      imgPath: "./szedes2.jpg",
    },
    {
      id: 1,
      linkId: "egyedi",
      title: "Egyedi megrendelések",
      body: "Egyedi ajándékok, ajándékcsomagok elkészítését is szívesen vállalom. Keress bizalommal.",
      buttonText: "Érdekel",
      buttonHide: true,
      imgPath: "./eskuvoi-ajandek.jpg",
    },
    {
      id: 2,
      title: "Családi napok",
      linkId: "csaladinap",
      body:
        "Ugrálóvárral, kézművesz foglalkozással, óriás játékokkal, arcfestéssel várunk mindenkit szeretettel.\n" +
        "Részletekért és hogy ne maradj le a naprakész információkról kövess minket facebook-on.",
      buttonText: "Érdekel",
      buttonHide: true,
      imgPath: "./csaladi.jpg",
    },
  ];

  return (
    <Layout>
      <Header title={"Szolgáltatások"} />

      <Typography
        variant="h2"
        textAlign="center"
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 12, xl: 12 },
          mb: { xs: 0, sm: 0, md: 0, lg: 5, xl: 5 },
          color: "primary.dark",
        }}
      >
        Éld át te is ezt a csodát!
      </Typography>

      <Services services={services} mb={20} mt={15} />

      <MapWithFormWrapper />
    </Layout>
  );
}
