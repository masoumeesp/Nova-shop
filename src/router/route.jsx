import { createBrowserRouter, Outlet } from "react-router";

import Home from "../Home/home";
import HiPage from "./hi/hi";
import AboutUsPage from "../about-us/aboutUsPage";
import TitlesPage from "../Titles/titlesPage";
import PopularproductsPage from "../popularProducts/popularProducts";
import DiscountedProductesPage from "../DiscountedProducts/discountedProducts";
import NewProductsPage from "../newProducts/newProductsPage";
import SingleProductPage from "./singleProducts/singleProductPage";
import NotFoundPage from "../NotFound/NotFoundPage";
import ProductsCart from "../ProductsCart/productsCart";
import AllProducts from "../allProducts/allProducts";

import ScrollToTop from "../Home/components/scrollTop";

// Layout اصلی
function Layout() {
  return (
    <>
      <ScrollToTop />
      <Outlet />
    </>
  );
}

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
      {
        path: "/product/:id",
        element: <SingleProductPage />,
      },
      {
        path: "/popular-products",
        element: <PopularproductsPage />,
      },
      {
        path: "/hi",
        element: <HiPage />,
      },
      {
        path: "/about-us",
        element: <AboutUsPage />,
      },
      {
        path: "/categories",
        element: <TitlesPage />,
      },
      {
        path: "/discounted-products",
        element: <DiscountedProductesPage />,
      },
      {
        path: "/new-products",
        element: <NewProductsPage />,
      },
      {
        path: "/products-Cart",
        element: <ProductsCart />,
      },
      {
        path: "/all-products",
        element: <AllProducts />,
      },
    ],
  },
]);
