import Header from "../components/Header";
import * as React from "react";
import { useEffect, useRef, useState } from "react";
import Layout from "../components/Layout";
import OrderForm from "../components/OrderForm";
import { loadCarriers, loadProductCMS, loadProducts } from "../lib/load-cms";
import { findMatchingProducts, pairCarriers } from "../lib/utils";
import ProductDisplayV2 from "../components/ProductDisplayV2";

const carriersFE = [
  {
    id: 0,
    name: "MPL Postapont",
    uniqueName: "mpl",
    logo: "./postapont-logo.png",
    width: "40",
    price: 1199,
  },
  {
    id: 1,
    name: "FOXPOST",
    uniqueName: "foxpost",
    logo: "./foxpost_logo_red.png",
    width: "30",
    price: 1599,
  },
  {
    id: 2,
    name: "Packeta",
    uniqueName: "packeta",
    logo: "./packeta-logo.jpg",
    width: "35",
    price: 1999,
  },
  {
    id: 3,
    name: "Házhozszállítás (MPL)",
    uniqueName: "home",
    logo: "./mpl-logo-no-bg.png",
    width: "40",
    price: 1999,
  },
  {
    id: 4,
    name: "Személyes átvétel",
    uniqueName: "inPerson",
    logo: "./inPerson-icon.png",
    width: "30",
    price: 0,
  },
];

export async function getStaticProps() {
  const cmsData = await loadProductCMS();
  const products = await loadProducts().then((data) => {
    return data;
  });
  const carriersBE = await loadCarriers().then((data) => {
    return data;
  });
  const carriers = pairCarriers(carriersFE, carriersBE);
  let matchingProducts = findMatchingProducts(cmsData.products, products);
  const productsToDisplay = matchingProducts.length > 0 ? matchingProducts : [];

  return {
    props: {
      // productsToDisplay,
      carriers,
    },
  };
}

export default function Products({ carriers }) {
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

  const instructions = [
    {
      id: 0,
      step: "1. Lépés",
      text: "Töltsd ki a bal oldalon található megrendelő lapot. Kérlek ügyelj a helyes kitöltésre.",
    },
    {
      id: 1,
      step: "2. Lépés",
      text: "Amikor megérkezik hozzám a rendelés, felhívlak a megadott telefonszámon, és egyeztetjük a részleteket. Amennyiben véletlenül nem jó számot gépeltél be, akkor üzenet írok.",
    },
    {
      id: 2,
      step: "3. Lépés",
      text: "Egyeztetés után küldök részedre egy visszaigazolást, ami tartalmazni fogja az átutaláshoz szükséges adatokat.",
    },
    {
      id: 3,
      step: "4. Lépés",
      text: "Az összeg beérkezése után feladom részedre a csomagot, amit az általad kiválaszott módon juttatok el hozzád.",
    },
  ];

  return (
    <Layout>
      <Header title={"Termékek"} />

      <ProductDisplayV2 products={productsToDisplay} />
      <OrderForm
        instructions={instructions}
        products={productsToDisplay}
        carriers={carriers}
      />
    </Layout>
  );
}
