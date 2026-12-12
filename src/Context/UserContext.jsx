import axios from "axios";
import { createContext, useEffect, useState } from "react";

export const User = createContext(null);

export default function UserProvider({ children }) {
  const [cartProducts, setCartProducts] = useState(() => {
    return JSON.parse(localStorage.getItem("cartProducts")) || [];
  });
  const [APIproducts, setAPIProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteProduct, setDeleteProduct] = useState(false);
  const [discountTimer, setDiscountTimer] = useState(
    parseInt(localStorage.getItem("discountTimer")),
  );
  const [isLogIn, setIsLogIn] = useState(false);
  const [isLogWindowOpen, setIsLogWindowOpen] = useState(false);
  const [isSignWindowOpen, setIsSignWindowOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    async function getProducts() {
      try {
        const response = await axios.get("https://dummyjson.com/products", {
          params: {
            limit: 0,
          },
        });
        setAPIProducts(response.data.products);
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
        APIproducts,
        cartProducts,
        setCartProducts,
        loading,
        setDeleteProduct,
        deleteProduct,
        discountTimer,
        setDiscountTimer,
        isLogIn,
        setIsLogIn,
        isLogWindowOpen,
        setIsLogWindowOpen,
        isSignWindowOpen,
        setIsSignWindowOpen,
        password,
        setPassword,
        confirmPassword,
        setConfirmPassword,
      }}
    >
      {children}
    </User.Provider>
  );
}
