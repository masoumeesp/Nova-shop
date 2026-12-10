import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router";
import SearchedCard from "../../Home/components/SearchedCard";
import { User } from "../../Context/UserContext";
import MenuDrawer from "../../Home/components/MenuDrawer";
import CartDrawer from "../../Home/components/cartDrawer";
import { IoHomeOutline } from "react-icons/io5";
import CategoryDiv from "../../category/categoryDiv";
import { CgProfile } from "react-icons/cg";

export default function Headers({ productInfo }) {
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const { cartProducts, isLogIn } = useContext(User);
  console.log(isLogIn);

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
      <header className="bg-secondary flex flex-col">
        {/* والد ثابت هدر 1 و 2 */}
        <div className="fixed top-0 right-0 left-0 z-50 bg-secondary w-full">
          {/* هدر 1 */}
          <div className="w-full px-3 sm:px-6 lg:px-10">
            <div className="relative flex flex-row flex-wrap gap-y-2 justify-between items-center w-full py-2 h-auto min-h-20 sm:flex-nowrap sm:h-20 sm:py-2">
              {/* لوگو */}
              <Link to={"/"} className="shrink-0 order-2 sm:order-1">
                <img
                  className="w-22 sm:w-32 lg:w-40 logo-float"
                  src="/images/NOVA Shop Futuristic E-Commerce Logo.png"
                  alt="NovaShop"
                />
              </Link>

              {/* سرچ باکس */}
              <div
                className="relative order-3 w-full min-w-0 mt-2 z-10
                sm:order-none sm:absolute sm:top-[50%] sm:left-[50%]
                sm:-translate-x-[50%] sm:-translate-y-[50%]
                sm:flex-none sm:w-auto sm:min-w-0 sm:mx-0 sm:mt-0"
              >
                <div className="flex flex-row text-white relative w-full">
                  <input
                    id="searchInput"
                    value={search}
                    onChange={(event) => {
                      console.log(event.target.value);
                      setSearch(event.target.value.toLowerCase());
                    }}
                    className="px-9 py-1 h-12 border-2 border-main rounded-xl
                    focus:outline-0 focus:bg-search-hover
                    w-full text-md
                    sm:text-sm sm:w-70
                    md:text-xl md:w-90
                    lg:w-100 lg:h-auto"
                    type="text"
                    placeholder="جستجو ..."
                  />

                  {/* نتایج جستجو */}
                  {filteredProducts.length > 0 && (
                    <div className="absolute h-[400px] opacity-100 flex flex-col z-50 top-[100%] left-[50%] -translate-x-[50%] overflow-y-auto rounded-sm w-full">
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
                  )}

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

              {/* ورود و ثبت نام و سبد خرید */}
              <div className="flex flex-row items-center order-1 sm:order-2 text-white gap-3 sm:gap-4 lg:gap-5 text-xl sm:text-sm lg:text-lg shrink-0">
                {/* پروفایل */}
                <Link
                  to={"/dashboard"}
                  className={`hover:text-gray-400 hidden ${isLogIn && "sm:flex"} duration-300 whitespace-nowrap`}
                >
                  <img
                    src="/icons/account_circle_28dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                    className="lg:w-8"
                  />
                </Link>

                {/* ورود / ثبت نام */}
                <Link
                  to={"/"}
                  className={`hover:text-gray-400 hidden ${!isLogIn && "sm:flex"} duration-300 whitespace-nowrap`}
                >
                  ورود/ثبت نام
                </Link>

                <CartDrawer
                  cartQuantity={cartQuantity}
                  productInfo={productInfo}
                />

                {/* برگر منو */}
                <MenuDrawer />
              </div>
            </div>
          </div>

          {/* هدر 2 */}
          <nav className="hidden relative z-50 sm:flex flex-row items-center bg-secondary w-full text-white gap-3 sm:gap-4 lg:gap-10 px-3 sm:px-6 lg:px-10 py-3 sm:py-4 text-[10px] sm:text-xs lg:text-lg">
            <Link
              to={"/"}
              className="hover:text-gray-400 duration-300 flex flex-row gap-1 shrink-0 items-center"
            >
              صفحه اصلی
              <IoHomeOutline />
            </Link>

            {/* دسته بندی ها */}
            <CategoryDiv />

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
              to="/contact-us"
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
