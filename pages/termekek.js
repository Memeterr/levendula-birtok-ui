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
      name: "Product #0",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 2,
      price: 1400,
    },
    {
      id: 1,
      name: "Product #1",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 5,
      price: 500,
    },
    {
      id: 2,
      name: "Product #2",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1000,
    },
    {
      id: 3,
      name: "Product #3",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: false,
      quantity: 0,
      price: 1500,
    },
    {
      id: 4,
      name: "Product #4",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      imgUrl: "/02.jpg",
      inStock: true,
      quantity: 6,
      price: 2000,
    },
    {
      id: 5,
      name: "Product #5",
      description:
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
