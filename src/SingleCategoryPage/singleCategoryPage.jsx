import { useParams } from "react-router";
import { products } from "../data";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";
import CategoryProduct from "./categoryProductCard";
import { motion } from "framer-motion";

export default function SingleCategoryPage() {
  const { idCategory } = useParams();
  return (
    <>
      <Headers />

      <main
        className="flex flex-col 
      my-0 mx-3 
      lg:mx-10 lg:my-7
       gap-5 bg-white
        lg:py-5 lg:px-5 rounded-xl"
      >
        <h1 className="lg:text-xl text-black">
          دسته بندی : <span className="text-main font-bold">{idCategory}</span>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-row justify-center flex-wrap gap-2"
        >
          {products
            .filter((item) => item.category === idCategory)
            .map((item) => {
              return (
                <CategoryProduct
                  brand={item.brand}
                  category={item.category}
                  description={item.description}
                  id={item.id}
                  image={item.image}
                  name={item.name}
                  price={item.price}
                  rating={item.rating}
                  key={item.id}
                  oldPrice={item.oldPrice}
                  discount={item.discount}
                />
              );
            })}
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
