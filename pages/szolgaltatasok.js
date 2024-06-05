import Layout from "../components/Layout";
import Header from "../components/Header";
import * as React from "react";
import MapWithFormWrapper from "../components/MapWithFormWrapper";
import Services from "../components/Services";
import Typography from "@mui/material/Typography";

function determineNextHarvestTime() {
  //TODO refactor into a common file
  // current month is 5 (june) or 6 (july)
  const currentMonth = new Date().getMonth();
  if (currentMonth <= 4) {
    return `${new Date().getFullYear()}. júniusban.`;
  } else if (currentMonth >= 7) {
    return `${new Date().getFullYear() + 1}. júniusban.`;
  }
  return null;
}

export default function ServicesPage() {
  const services = [
    {
      id: 0,
      linkId: "levendulaszuret",
      title: '"Szedd magad" levendulaszüret',
      body:
        "Évente egyszer két hónapig van lehetőség a szüretre." +
        "\nA levendulát a helyszínen vásárolt aratótáskába lehet szedni, melynek ára:\n\n• kicsi - 1.000 Ft\n • közepes - 2.000 Ft\n • nagy - 3.000 Ft\n • öko - 3.000 Ft.\n\n" +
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
      body: "Egyedi ajándékok, ajándékcsomagok elkészítését is szívesen vállalom.\nHa esetleg egy termék tetszett meg a webshopban, de már nincs készleten, akkor is keress bizalommal, hiszen egyedi megkereséskor elkészítem neked a kért termékeket.",
      buttonText: "Érdekel",
      buttonHide: true,
      imgPath: "./eskuvoi-ajandek.jpg",
    },
    {
      id: 2,
      title: "Családi napok",
      linkId: "csaladinap",
      body:
        "Ugrálóvárral, kézművesz foglalkozással, óriás játékokkal, arcfestéssel várunk mindenkit szeretettel.\n\n" +
        "Az alábbi időpontokban kerül megrendezésre családi nap:\n" +
        "• 2024. június 8.-án 10:00-tól 19:00-ig (szombat), Kézműves foglalkozások 13:00-tól\n" +
        "• 2024. június 15.-án 10:00-tól 19:00-ig (szombat)\n" +
        "• 2024. június 23.-án 10:00-tól 19:00-ig (vasárnap)\n\n" +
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
