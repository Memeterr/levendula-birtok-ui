import Header from "./components/Header";
import * as React from "react";
import Layout from "./components/Layout";
import ProductDisplay from "./components/ProductDisplay";
import OrderForm from "./components/OrderForm";

export default function Products() {
  return (
    <Layout>
      <Header title={"Termékek"} />

      <ProductDisplay />
      <OrderForm />
    </Layout>
  );
}
