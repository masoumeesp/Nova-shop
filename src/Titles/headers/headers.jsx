import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import SearchedCard from "../../Home/components/SearchedCard";
import MobileMenu from "@/Home/components/Drawer";
import Drawer from "@/Home/components/Drawer";

export default function Headers() {
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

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
      } finally {
        setLoading(false);
      }
    }
    getProduct();

    return () => clearTimeout(id);
  }, [search]);

  return (
    <>
      {/* هدر */}
      <header className="flex bg-secondary flex-col -mb-8 sm:mb-31 md:mb-32 lg:mb-34">
        {/* هدر 1 */}
        <div className="absolute z-20 bg-secondary w-full px-3 sm:px-6 lg:px-10 top-0 left-0">
          <div className="relative flex justify-between items-center py-1 sm:gap-y-2 sm:py-2">
            {/* لوگو */}
            <Link to={"/"} className="shrink-0 order-2 sm:order-1">
              <img
                className="w-22 sm:w-32 lg:w-40"
                src="/images/NovaShop Purple Motion Logo.png"
                alt=""
              />
            </Link>

            {/* سرچ باکس */}
            <div className="absolute top-[50%] left-[50%] -translate-x-[50%] -translate-y-[50%] flex-1 min-w-0 mx-1 sm:flex-none sm:w-auto sm:mx-0 sm:absolute sm:left-[50%] sm:-translate-x-[50%]">
              <div className="flex flex-row text-white relative w-full">
                <input
                  id="searchInput"
                  value={search}
                  onChange={(event) => {
                    console.log(event.target.value);
                    setSearch(event.target.value.toLowerCase());
                  }}
                  className="px-8 py-1 border-2 border-main rounded-xl focus:outline-0 focus:bg-search-hover w-30 text-xs sm:text-sm md:text-lg sm:w-48 md:w-56 lg:w-64"
                  type="text"
                  placeholder="جستجو..."
                />

                <div className="absolute h-[400px] opacity-100 fixed flex flex-col z-50 top-[100%] left-[50%] -translate-x-[50%] overflow-y-auto rounded-sm w-full sm:w-64">
                  {filteredProducts.map((item) => {
                    return (
                      <SearchedCard
                        key={item.id}
                        name={item.title}
                        price={item.price}
                        brand={item.category}
                      />
                    );
                  })}
                </div>

                <button className="hover:cursor-pointer">
                  <img
                    className="absolute top-1/2 right-2 -translate-y-1/2 w-4 sm:w-6"
                    src="/icons/search_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                  />
                </button>

                <button
                  className={`absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer ${search === "" ? "hidden" : "flex"}`}
                  onClick={() => setSearch("")}
                >
                  <img
                    src="/icons/close_28dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                  />
                </button>
              </div>
            </div>

            {/* ورود و ثبت نام */}
            <div className="flex flex-row items-center order-1 sm:order-2 text-white gap-3 sm:gap-6 lg:gap-10 text-xs sm:text-sm lg:text-base shrink-0">
              <a
                href=""
                className="hover:text-gray-400 hidden sm:flex duration-300 whitespace-nowrap"
              >
                ورود/ثبت نام
              </a>

              <a
                className="flex flex-row hover:text-gray-400 duration-300 whitespace-nowrap order-2"
                href=""
              >
                <div className="flex flex-row items-center gap-2">
                  <span className="hidden sm:inline">سبد خرید</span>
                  <img
                    src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                    className="w-5 sm:w-5"
                  />
                </div>
              </a>

              <Drawer />
            </div>

            {/* برگر منو */}

            {/* هدر 2 - بدون تغییر */}
            <div className="fixed absolute z-30 lg:flex lg:flex-row md:flex md:flex-row sm:flex sm:flex-row bg-secondary w-full mt-20 text-white gap-4 sm:gap-4 lg:gap-10 px-3 sm:px-6 lg:px-10 py-3 sm:py-4 items-center top-[0%] right-0 hidden text-xs sm:text-xs lg:text-base">
              <Link
                to={"/categories"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
              >
                دسته بندی ها
                <img
                  src="/icons/menu_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>

              <Link
                to={"/popular-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
              >
                پر فروش ترین ها
                <img
                  src="/icons/local_fire_department_28dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>

              <Link
                to={"/discounted-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
              >
                پیشنهاد های ویژه
                <img
                  src="/icons/sell_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>

              <Link
                to={"/new-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
              >
                محصولات جدید
                <img
                  src="/icons/rocket_launch_28dp_FFF_wght500_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>

              <Link
                to={"/about-us"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 cursor-pointer shrink-0 items-center"
              >
                درباره ما
                <img
                  src="/icons/info_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>

              <Link
                to="/#footer"
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
              >
                تماس با ما
                <img
                  src="/icons/call_28dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
                  alt=""
                  className="sm:w-4"
                />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
