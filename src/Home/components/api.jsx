import axios from "axios";
import { useEffect, useState } from "react";

export default function Api() {
  const [filteredProducts, setFilteredProducts] = useState([]);
  useEffect(() => {
    async function getProducts() {
      try {
        const result = await axios.get(
          "https://dummyjson.com/products?limit=0",
        );
        const data = result.data.products;
        const filtered = data.filter((item) => item.id < 11);
        setFilteredProducts(filtered);
        console.log(filtered);
      } catch (error) {
        console.log(error);
      }
    }
    getProducts();
  }, []);
}
