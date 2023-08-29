import Header from "../components/Header";
import * as React from "react";
import Layout from "../components/Layout";
import ProductDisplay from "../components/ProductDisplay";
import OrderForm from "../components/OrderForm";

export default function Products() {
  const instructions = [
    {
      id: 0,
      step: "1. Lépés",
      text: "Töltsd ki a bal oldalon található megrendelő lapot. Kérlek ügyelj, a helyes kitöltésre. Kattints az „elküldöm a megrendelésem” gombra.",
    },
    {
      id: 1,
      step: "2. Lépés",
      text: "Amikor megérkezik hozzám a rendelés, felhívlak a megadott telefonszámon, és egyeztetjük a részleteket. Amennyiben véletlenül nem jó számot gépeltél be, akkor üzenet írok.",
    },
    {
      id: 2,
      step: "3. Lépés",
      text: "Egyeztetés után küldök részedre egy visszaigazolást, ami tartalmazni fogja a rendelt terméket/termékeket, a fizetendő összeget és az átutaláshoz szükséges adatokat.",
    },
    {
      id: 3,
      step: "4. Lépés",
      text: "Az összeg beérkezése után feladom részedre a csomagot, amit a FOXPOST/Easybox/MPL szállít. Díja: 5kg-ig: 1499 Ft",
    },
  ];
  const products = [
    {
      id: 0,
      name: "Levendula olaj",
      shortDescription:
        "A rendkívül illatos, évelő levendulacserje virágzó végeiből kivont 100% tisztaságú természetes levendula illóolaj.",
      longDescription:
        "2023 évben a Birtok történetében először aratás után a friss francia levendula virágzatot elvittük egy biogyógynövény-lepárló üzembe, ahol elkészült életünk első, teljes mértékben saját levendulaolaja.  Fontos megjegyezni, hogy a valódi levendula (Lavandula angustifolia) teljesen biztonságos a kisbabák számára is, magas észter tartalma miatt nyugtató hatással bír, míg az angol/hibrid levendulákhoz tartozó levendula fajták magas kámfortartalma miatt ellenjavallt kicsi gyerekek számára. Ugyanez a helyzet a konyhai felhasználásra is: fagylaltok, szörpök, sütemények ízesítésére a francia (valódi) levendulából kinyert olajat használjuk!\n" +
        " Több, mint 70 különböző problémára bizonyult hatásosnak az évezredek tapasztalatai alapján.",
      useCases:
        "– Aromalámpában légfrissítőnek, fertőtlenítésre\n" +
        "– Párnára csepegtetve mély alváshoz\n" +
        "– Halántékba masszírozva fejfájás csökkentésére\n" +
        "– Kisebb égési sérülések esetén, hűtés után fájdalomcsökkentésre, hámregenerálásra\n" +
        "– Idegrendszer kiegyensúlyozására, lelki görcsoldásra\n" +
        "– Menstruációs és bélgörcsökre\n" +
        "– Parazitairtásra\n" +
        "– Májregenerálásra/epehajtásra\n" +
        "– Sebgyógyításra, aknéra, lábszárfekélyre\n" +
        "– Csípésekre, egyéb allergiás bőrelváltozásokra\n" +
        "– Láb/hüvelygombásodásra\n" +
        "– Vírusos és bakteriális megbetegedésekre",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 2,
      price: 1400,
    },
    {
      id: 1,
      name: "Szárított levendulavirág",
      shortDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      useCases:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 5,
      price: 500,
    },
    {
      id: 2,
      name: "Levendulával töltött illatzsák",
      shortDescription:
        "100% levendula töltetű felakasztható illatzsák különböző anyagok felhasználásával.",
      longDescription:
        "100% levendula töltetű felakasztható illatzsák különböző anyagok felhasználásával.",
      useCases:
        "Helyezd az ágyad közelébe, hogy biztosítsa a nyugodt alvást.\n" +
        "\n" +
        "Helyezd az íróasztalodra, hogy csökkentse a stresszt.\n" +
        "\n" +
        "Helyezd közeledbe, ha meditálsz, hogy segitse a megnyugvást.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1000,
    },
    {
      id: 3,
      name: "Relaxációs szempárna",
      shortDescription: "100% levendula töltetű szempárna.",
      longDescription: "100% levendula töltetű szempárna.",
      useCases: "Segíti az alvást, segíti a meditációt.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1500,
    },
    {
      id: 4,
      name: "Levendulaszörp",
      shortDescription:
        "Friss levendula virágából hagyományos módon, saját receptúra alapján, tartósító- és színezékmentesen készített szörp.",
      longDescription:
        "Szörpünk előállítása a levendula szüretelésétől kezdve egészen a címkézésig kézzel történik.\n" +
        "Friss orvosi levendula virágából hagyományos módon, saját receptúra alapján,\n" +
        "tartósító- és színezékmentes készítjük termékünket.\n" +
        " \n" +
        "Összetevők: friss levendula virág, cukor, citromsav",
      useCases:
        "Ízlés szerint vagy 2dl vízben 1 evőkanál szörpöt összekevere.\n" +
        "\n" +
        "Gyermekeknek, felnőtteknek egyaránt ajánlom. Kóstolása frissítő, nyarat idéző érzés.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 6,
      price: 2000,
    },
    {
      id: 5,
      name: "Product #5",
      shortDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      longDescription:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      useCases:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 2,
      price: 600,
    },
  ];

  return (
    <Layout>
      <Header title={"Termékek"} />

      <ProductDisplay products={products} />
      <OrderForm instructions={instructions} products={products} />
    </Layout>
  );
}
