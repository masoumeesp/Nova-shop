import { useState } from "react";
import Headers from "../Titles/headers/headers";
import { products } from "../data";
import NewProductsCard from "./newProductsCard";
import Footer from "../Home/components/Footer";

export default function NewProductsPage() {
  return (
    <>
      <Headers />

      <div className="flex flex-row flex-wrap gap-4 p-4 mt-20 sm:p-6 md:p-8 lg:p-10 ">
        {products
          .filter((item) => item.quantity > 12)
          .map((item) => {
            return (
              <NewProductsCard
                id={item.id}
                key={item.id}
                brand={item.brand}
                category={item.category}
                image={item.image}
                name={item.name}
                price={item.price.toLocaleString("fa-IR")}
                oldPrice={item.oldPrice.toLocaleString("fa-IR")}
                rating={item.rating}
                quantity={item.quantity}
              />
            );
          })}
      </div>

      <Footer />
    </>
  );
}
