import { products } from "../data";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";
import DiscountedCard from "./discountedCard";
import { motion } from "framer-motion";

export default function DiscountedProductesPage() {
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
          .filter((item) => item.discount > 12)
          .map((item) => {
            return (
              <DiscountedCard
                id={item.id}
                key={item.id}
                brand={item.brand}
                category={item.category}
                image={item.image}
                name={item.name}
                price={item.price.toLocaleString("fa-IR")}
                oldPrice={item.oldPrice.toLocaleString("fa-IR")}
                rating={item.rating}
                discount={item.discount}
              />
            );
          })}
      </motion.div>

      <Footer />
    </>
  );
}
