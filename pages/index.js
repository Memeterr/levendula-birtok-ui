import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Layout from "../components/Layout";
import Header from "../components/Header";
import Typography from "@mui/material/Typography";
import Services from "../components/Services";
import "swiper/css";
import "swiper/css/navigation";
import ProductCarousel from "../components/ProductCarousel";
import MapWithFormWrapper from "../components/MapWithFormWrapper";
import { loadProductCMS, loadProducts } from "../lib/load-cms";
import { findMatchingProducts } from "../lib/utils";

export default function Home() {
  // const cosmic = createBucketClient({
  //   bucketSlug: process.env.NEXT_PUBLIC_COSMIC_BUCKET_SLUG,
  //   readKey: process.env.NEXT_PUBLIC_COSMIC_READ_KEY,
  // });
  // async function testCosmic() {
  //   return cosmic.objects.findOne({
  //     type: "services",
  //     slug: "teszt-title",
  //   });
  // }
  //testCosmic().then((item) => console.log(item));

  const services = [
    {
      id: 0,
      title: "Levendulaszüret",
      body:
        "2020. óta várjuk a levendula imádókat a Szarvasi Levendula Birtokra a levendula szüretre, ahol mindenki saját tempójában szedheti meg az aratótasakját. A Birtokon jelenleg 3 féle levendulafajtát lehet szedni, általában június közepétől július végéig. természetesen az időjárás nagyban befolyásolja a szüret idejét, hiszen a múlt években is tapasztalt sok héten át tartó borzasztó kánikula meggyorsítja a virágok elnyílását. A szezon meghosszabbítását az angol levendula telepítésével értük el, ami nagyon népszerű a látogatóink körében, elsősorban kámforosabb, intenzív illata és vastag hosszú virágszára miatt.\n\n" +
        "A 2025. évi Levendula szüret részleteiről és programjairól a lenti gombra kattintva tájékozódhat.",
      buttonText: "Érdekel",
      buttonLink: "/levendulaszuret#szuret",
      buttonHide: false,
      imgPath: "./levendula-birtok.jpg",
    },
    {
      id: 1,
      title: "Családi nap",
      body:
        //"2022. évben vezettük be először a Levendula Szüret keretében a Családi Napok megrendezését. Ezen napokon a levendula szüretelésének lehetősége mellett változatos programokkal készülünk, melyekben a kicsiktől az idősebb korosztályig mindenki megtalálja a neki tetsző elfoglaltságot.\n\n" +
        //"Minden látogatót levendula szörp és levendulás keksz kostolóval várunk, melyet az árnyékban vagy a légkondicionált, akadálymentesített kiszolgáló épületünkben fogyaszthat el.\n\n" +
        "A Családi Napokat előre meghirdetett időpontokban tartjuk, mindig hétvégén, általában szombaton 10,00-19,00 óráig. A gyerekeknek mindig nagy örömet okoz az ugrálóvár, arcfestés, óriás játékok. Kézműves foglalkozásokon kreatív szakemberek által lehetőség nyílik néhány friss vagy szárított levendulából készülő ajándéktárgy elkészítésére. A látogatók többsége a Családi Napon több órát tölt el nálunk, nyugalomban, természetközeli környezetben, kiszakadva a mindennapok hajtásából.\n\n" +
        "Az idén megrendezésre kerülő Családi Napok időpontjai és további részletes információ a lenti gombra kattintva érhető el.",
      buttonText: "Érdekel",
      buttonLink: "/szolgaltatasok#csaladinap",
      buttonHide: false,
      imgPath: "./csaladinap.jpg",
    },
    {
      id: 2,
      title: "Termékek vásárlása",
      body:
        "A Szarvasi Levendula Birtok levenduláját felhasználva változatos kézműves termékeket készítünk. Minden a saját műhelyünkben, saját vegyszermentes alapanyagból, nagy körültekintéssel készül.\n\n" +
        "Nézz körül a kínálatunkban! Ajánljuk a harmónikus ízű levendula szörpöt, nyugtató illatú szempárnát, illatpárnát, illóolajunkat és további kézműves termékünket, melyek személyesen átvehetők Szarvason a Levendula Birtokon vagy postai úton is eljuttatjuk hozzád.",
      buttonText: "Érdekel",
      buttonLink: "/termekek",
      buttonLinkSecondary: "/szolgaltatasok#egyedi",
      buttonHide: false,
      imgPath: "./kezmuves-termekek.jpg",
    },
    {
      id: 3,
      title: "Kézműves foglalkozások",
      body: "Aki nem járt még nálunk, el sem tudja képzelni, milyen jó a megnyugtató lila levendulatenger mellett ülve alkotni, majd boldogan hazavinni a kész ajándékot. Nagy sikerrel zajlik mindig a kézműves foglalkozás a Családi Napok keretében, melyen kreatív szakembereink segítségével bárki kipróbálhatja a benne szunnyadó őstehetséget. A bátrabbak levendulabuzogányt, levendula babát készíthetnek, lehet agyagból levendulás táblát formázni, de a kézműves alkotások tárháza szinte kimeríthetetlen.",
      buttonText: "Érdekel",
      buttonLink: "/szolgaltatasok#csaladinap",
      buttonHide: false,
      imgPath: "./kezmuves-buzogany.jpg",
    },
    {
      id: 4,
      title: "Ugrálóvár",
      body: "A levendula szüret időszakában, hétvégén a családok szívesen hozzák ki gyermekeiket, akik részére az ugrálóvár felállításával további időtöltést kínálunk. Az ugrálóvárat egyszerre 5 gyermek használhatja, 25 kg testsúlyig. A biztonság érdekében szülői felügyeletre szükség van.",
      buttonText: "Érdekel",
      buttonLink: "/szolgaltatasok#csaladinap",
      buttonHide: false,
      imgPath: "./ugralovar.jpg",
    },
  ];

  const [productsToDisplay, setProductsToDisplay] = useState([]);
  const isMounted = useRef(false);

  useEffect(() => {
    isMounted.current = true;
    if (isMounted) {
      (async () => {
        const cmsData = await loadProductCMS();
        const products = await loadProducts().then((data) => {
          return data;
        });
        let matchingProducts = findMatchingProducts(cmsData.products, products);
        const productsToDisplay =
          matchingProducts.length > 0 ? matchingProducts : [];
        setProductsToDisplay(productsToDisplay);
      })();
    }
    return () => {
      isMounted.current = false;
    };
  }, []);

  return (
    <Layout>
      <Header title={"Szarvasi Levendula Birtok"} />

      {/* Programs and services */}
      <Typography
        variant="h2"
        textAlign="center"
        sx={{
          mt: { xs: 5, sm: 5, md: 5, lg: 15, xl: 15 },
          mb: { xs: 0, sm: 0, md: 0, lg: 5, xl: 5 },
        }}
      >
        Programok, szolgáltatások
      </Typography>

      <Services
        services={services}
        sx={{ mb: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 } }}
      />

      {/* Products display */}
      <ProductCarousel products={productsToDisplay} />

      {/* About us section */}
      <Typography
        variant="h2"
        textAlign="center"
        sx={{ mt: { xs: 5, sm: 5, md: 5, lg: 5, xl: 5 } }}
      >
        Kapcsolat
      </Typography>
      <MapWithFormWrapper />
    </Layout>
  );
}
