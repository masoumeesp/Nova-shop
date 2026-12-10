import { useContext, useEffect } from "react";
import Cookies from "js-cookie";
import { User } from "../Context/UserContext";

export default function ProtectSignInRoute({ children }) {
  const { isLogIn, setIsLogIn } = useContext(User);
  console.log(isLogIn);

  useEffect(() => {
    const token = Cookies.get("token");

    if (token) {
      setIsLogIn(true);
    }
  }, [setIsLogIn]);

  return children;
}
