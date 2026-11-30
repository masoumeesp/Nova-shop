import { BrowserRouter, Routes, Route, RouterProvider } from "react-router";
import Home from "./Home/home";
import Popularproducts from "./popularProducts/PopularProducts";
import AboutUsPage from "./about-us/aboutUsPage";
import { router } from "./router/route";
import UserProvider from "./Context/UserContext";

export default function App() {
  return (
    <>
      <UserProvider>
        <RouterProvider router={router}>
          {/* متن خطا */}
          {/* <Toaster></Toaster> */}
        </RouterProvider>
      </UserProvider>
    </>
  );
}
