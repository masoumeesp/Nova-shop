import { titles } from "../data";
import Classification from "../Home/components/Classification";
import Footer from "../Home/components/Footer";
import Headers from "./headers/headers";
import { motion } from "framer-motion";

export default function TitlesPage() {
  return (
    <>
      <Headers />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.4 }}
        className="
  flex flex-row flex-wrap
  justify-center items-center
  gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8
  px-20 sm:px-5 md:px-8 lg:px-10
  mt-20 sm:mt-28 md:mt-32 lg:mt-36
  mb-10 sm:mb-14 md:mb-16 lg:mb-20
"
      >
        {titles.map((item) => {
          return (
            <Classification
              key={item.category}
              img={item.image}
              title={item.category}
            />
          );
        })}
      </motion.div>
      <Footer />
    </>
  );
}
