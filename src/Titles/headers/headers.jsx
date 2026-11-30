import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import SearchedCard from "../../Home/components/SearchedCard";
import { ClipLoader } from "react-spinners";

export default function Headers() {
  const [search, setSearch] = useState("");
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

  // useEffect(() => {
  //   const id = setTimeout(() => {
  //     const result = products.filter((item) => {
  //       const match1 = item.name.toLocaleLowerCase().includes(search);
  //       const match2 = item.category.toLocaleLowerCase().includes(search);
  //       const match3 = item.brand.toLocaleLowerCase().includes(search);
  //       const match4 = item.description.toLocaleLowerCase().includes(search);
  //       const match5 = search !== "";

  //       return (match1 || match2 || match3 || match4) && match5;
  //     });
  //     setFilteredProducts(result);
  //   }, 500);
  //   return () => clearTimeout(id);
  // }, [search]);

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
      <header className="flex flex-col mb-35">
        {/* هدر 1 */}
        <div className="absolute z-20 bg-secondary w-full px-10 fixed top-0 left-0">
          <div className="relative  flex flex-row justify-between items-center ">
            {/* لوگو */}
            <Link to={"/"}>
              <img
                className="w-40"
                src="/images/NovaShop Purple Motion Logo.png"
                alt=""
              />
            </Link>
            {/* سرچ باکس */}
            <div className="absolute left-[50%]  -translate-x-[50%] ">
              <div className="flex flex-row text-white relative">
                <input
                  id="searchInput"
                  value={search}
                  onChange={(event) => {
                    console.log(event.target.value);

                    setSearch(event.target.value.toLowerCase());
                  }}
                  className="px-10 p-1 border-2 border-main rounded-xl focus:outline-0 focus:bg-search-hover"
                  type="text"
                  placeholder="جستجو..."
                />

                <div className="absolute h-[400px] opacity-100 fixed flex flex-col z-50 top-[100%] left-[50%] -translate-x-[50%] overflow-y-auto rounded-sm">
                  {/* {filteredProducts.map((item) => {
            return (
              <SearchedCard
                key={item.id}
                name={item.name}
                price={item.price}
                brand={item.brand}
              />
            );
          })} */}

                  {filteredProducts.map((item) => {
                    return (
                      <SearchedCard
                        name={item.title}
                        price={item.price}
                        brand={item.category}
                      />
                    );
                  })}
                </div>
                <button className="hover:cursor-pointer">
                  <img
                    className="absolute top-1/2 right-2 -translate-y-1/2"
                    src="/icons/search_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                  />
                </button>

                <button
                  className={`absolute top-1/2 left-2 -translate-y-1/2 cursor-pointer ${search === "" ? "hidden" : "flex"}`}
                  onClick={() => setSearch("")}
                >
                  <img
                    src="public/icons/close_28dp_FFFFFF_FILL0_wght400_GRAD0_opsz24.svg"
                    alt=""
                  />
                </button>
              </div>
            </div>

            {/* ورود و ثبت نام */}

            <div className="flex flex-row text-white gap-10">
              <a href="" className="hover:text-gray-400 duration-300">
                ورود/ثبت نام
              </a>
              <a
                className="flex flex-row hover:text-gray-400 duration-300"
                href=""
              >
                سبد خرید
                <img
                  src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                  alt=""
                />
              </a>
            </div>

            {/* هدر 2 */}

            <div className="fixed absolute z-30 flex flex-row bg-secondary w-full mt-20 text-white gap-10 px-10 py-4 items-center top-[0%] right-0">
              <Link
                to={"/categories"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1"
              >
                دسته بندی ها
                <img
                  src="public/icons/menu_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                  className=""
                />
              </Link>
              <Link
                to={"/popular-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1"
              >
                پر فروش ترین ها
                <img
                  src="/icons/local_fire_department_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                />
              </Link>
              <Link
                to={"/discounted-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1"
              >
                پیشنهاد های ویژه
                <img
                  src="/icons/sell_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                />
              </Link>

              <Link
                to={"/new-products"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1"
              >
                محصولات جدید
                <img
                  src="/icons/rocket_launch_28dp_FFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                />
              </Link>

              <Link
                to={"/about-us"}
                className="hover:text-gray-400 duration-300 flex flex-row gap-1 cursor-pointer"
              >
                درباره ما
                <img
                  src="/icons/info_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                />
              </Link>
              <Link
                href="#footer"
                className="hover:text-gray-400 duration-300 flex flex-row gap-1"
              >
                تماس با ما
                <img
                  src="/icons/call_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                  alt=""
                />
              </Link>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
