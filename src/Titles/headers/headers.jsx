import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import SearchedCard from "../../Home/components/SearchedCard";
import { User } from "../../Context/UserContext";
import MenuDrawer from "../../Home/components/MenuDrawer";

export default function Headers() {
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const { cartProducts } = useContext(User);

  const cartQuantity = cartProducts.length.toLocaleString("fa-IR");

  useEffect(() => {
    if (search === "") {
      setFilteredProducts([]);
      return;
    }

    let id;

    function getProduct() {
      try {
        id = setTimeout(async () => {
          try {
            const response = await axios.get(
              `https://dummyjson.com/products/search?q=${search}`,
            );
            setFilteredProducts(response.data.products);
          } catch (error) {
            console.log(error);
          } finally {
            setLoading(false);
          }
        }, 500);
      } catch (error) {
        console.log(error);
      }
    }

    getProduct();

    return () => clearTimeout(id);
  }, [search]);

  return (
    <>
      {/* هدر */}
      <header className="bg-secondary flex flex-col -mb-23 sm:-mb-23 md:-mb-23 lg:-mb-22">
        {/* والد ثابت هدر 1 و 2 */}
        <div className="fixed top-0 right-0 left-0 z-50 bg-secondary w-full">
          {/* هدر 1 */}
          <div className="w-full px-3 sm:px-6 lg:px-10">
            <div className="relative flex justify-between items-center py-2 h-20 sm:gap-y-2 sm:py-2">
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
                    className="  px-9 py-1 h-12 lg:h-auto border-2 border-main rounded-xl focus:outline-0 focus:bg-search-hover w-40 focus:w-70 text-md sm:text-sm md:text-lg sm:w-48 md:w-56 lg:w-64"
                    type="text"
                    placeholder="جستجو ..."
                  />

                  {/* نتایج جستجو */}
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

                  {/* آیکون سرچ */}
                  <button className="hover:cursor-pointer">
                    <img
                      className="absolute top-1/2 right-2 -translate-y-1/2 w-6 lg:w-6"
                      src="/icons/search_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                    />
                  </button>

                  {/* پاک کردن سرچ */}
                  <button
                    className={`absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer ${
                      search === "" ? "hidden" : "flex"
                    }`}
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
              <div className="flex flex-row items-center order-1 sm:order-2 text-white gap-3 sm:gap-4 lg:gap-5 text-xl sm:text-sm lg:text-lg shrink-0">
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
                  <div className="relative flex flex-row items-center gap-1 text-center">
                    <img
                      src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                      alt=""
                      className="w-8"
                    />
                    <span className="absolute bottom-0 right-0 bg-red-500 w-4 h-4 text-center text-[13px] rounded-sm">
                      {cartQuantity}
                    </span>
                  </div>
                </a>

                {/* برگر منو */}
                <MenuDrawer />
              </div>
            </div>
          </div>

          {/* هدر 2 */}
          <nav className="hidden sm:flex flex-row items-center bg-secondary w-full text-white gap-3 sm:gap-4 lg:gap-10 px-3 sm:px-6 lg:px-10 py-3 sm:py-4 text-[10px] sm:text-xs lg:text-lg">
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
          </nav>
        </div>

        {/* فضای رزرو شده برای هدر ثابت */}
        <div className="h-[50px] sm:h-[105px] md:h-[110px] lg:h-[115px]"></div>
      </header>
    </>
  );
}
