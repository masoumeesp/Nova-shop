import { useContext, useEffect, useState } from "react";
import Popular from "./components/popular";
import axios from "axios";
import { User } from "../Context/UserContext";
import Headers from "../Titles/headers/headers";
import { ClimbingBoxLoader } from "react-spinners";
import Footer from "../Home/components/Footer";
import { motion } from "framer-motion";

export default function PopularproductsPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    if (search === "") {
      setFilteredProducts([]);
      return;
    }

    const id = setTimeout(async () => {
      try {
        const response = await axios.get(
          "https://dummyjson.com/products/search",
          {
            params: { q: search },
          },
        );

        setFilteredProducts(response.data.products);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }, 500);

    return () => clearTimeout(id);
  }, [search]);

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await axios.get("https://dummyjson.com/products", {
          params: {
            limit: 0,
          },
        });
        setProducts(response.data.products);
        console.log(response.data.limit);
      } catch (error) {
        console.log(error);
      }
    }

    getProducts();
  }, []);

  const filteredProductslimited = products.filter((item) => {
    return (
      item.category === "laptops" || item.category === "mobile-accessories"
    );
  });

  const { user, setInfo, logOut } = useContext(User);
  //  2 بار لاگ میکنه چون توی useEffect داره صفحه rerender میکنه
  console.log(user);
  // setInfo({ name: "masoume", age: 19 });

  return (
    <div className="">
      <Headers />

      {isLoading ? (
        <div className="flex flex-row justify-center items-center min-h-screen">
          <ClimbingBoxLoader color="#251b3b" size={27} speedMultiplier={0.8} />
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-row flex-wrap mx-3 lg:mx-10 my-7 gap-3"
        >
          {filteredProductslimited.map((item) => {
            return (
              <Popular
                id={item.id}
                key={item.id}
                category={item.category}
                brand={item.brand}
                image={item.images[0]}
                name={item.title}
                price={item.price}
                rating={item.reviews[0].rating}
              />
            );
          })}
        </motion.div>
      )}

      <Footer />
    </div>
  );
}
