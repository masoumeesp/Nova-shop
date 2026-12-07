import { useState } from "react";
import Headers from "../Titles/headers/headers";
import { products } from "../data";
import NewProductsCard from "./newProductsCard";
import Footer from "../Home/components/Footer";
import { motion } from "framer-motion";

export default function NewProductsPage() {
  return (
    <>
      <Headers />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.4 }}
        className="flex flex-row flex-wrap mx-3 lg:mx-10 mb-7 mt-15 lg:my-7 gap-1 lg:gap-3"
      >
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
      </motion.div>

      <Footer />
    </>
  );
}
