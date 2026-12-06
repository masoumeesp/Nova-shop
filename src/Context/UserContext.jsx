import axios from "axios";
import { Children, createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

export const User = createContext(null);

export default function UserProvider({ children }) {
  const [cartProducts, setCartProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("cartProducts")) || [];
  });
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteProduct, setDeleteProduct] = useState(false);
  const [discountTimer, setDiscountTimer] = useState(
    parseInt(localStorage.getItem("discountTimer")),
  );

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await axios.get("https://dummyjson.com/products", {
          params: {
            limit: 0,
          },
        });
        setProducts(response.data.products);
        console.log(response.data.products);
      } catch (error) {
        console.log(error);
      }
    }

    getProducts();
  }, []);

  return (
    <User.Provider
      value={{
        cartProducts,
        setCartProducts,
        loading,
        setDeleteProduct,
        deleteProduct,
        discountTimer,
        setDiscountTimer,
      }}
    >
      {children}
    </User.Provider>
  );
}
