import axios from "axios";
import { Children, createContext, useEffect, useState } from "react";
import Cookies from "js-cookie";

export const User = createContext(null);

export default function UserProvider({ children }) {
  const [user, setUser] = useState({ name: "معصومه" });
  const [loading, setLoading] = useState(true);

  function setInfo(info) {
    setUser(info);
  }

  // logOut function
  function logOut() {
    setUser({});
  }

  useEffect(() => {
    const token = Cookies.get("token");
    if (token) {
      try {
        async function getUserInfo() {
          const response = await axios.get(
            "https://api.codekeep.ir/api/AuthNew/GetProfile",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            },
          );
          console.log("Your info is : ", response.data);
        }

        getUserInfo();
      } catch (error) {
        console.log(error);
        setUser("");
      } finally {
        setLoading(false);
      }
    }
  }, []);

  return (
    <User.Provider value={{ user, logOut, setInfo, loading }}>
      {children}
    </User.Provider>
  );
}
