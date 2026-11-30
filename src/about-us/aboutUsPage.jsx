import { useEffect, useState } from "react";
import AboutUs from "../Home/components/AboutUs";
import Footer from "../Home/components/Footer";
import SearchedCard from "../Home/components/SearchedCard";
import Headers from "../Titles/headers/headers";

export default function AboutUsPage() {
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (search === "") {
      setFilteredProducts([]);
      return;
    }
    let id;
    function getProduct() {
      try {
        id = setTimeout(async () => {
          const response = await axios.get(
            `https://dummyjson.com/products/search?q=${search}`,
          );
          setFilteredProducts(response.data.products);
        }, 500);
      } catch (error) {
        console.log(error);
      }
    }
    getProduct();

    return () => clearTimeout(id);
  }, [search]);

  return (
    <div className="">
      <Headers />
      <div className="flex flex-col w-full">
        <AboutUs />
        <Footer />
      </div>
    </div>
  );
}
