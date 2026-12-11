import { useParams } from "react-router";
import Headers from "../../Titles/headers/headers";
import Footer from "../../Home/components/Footer";
import { useContext, useEffect, useState } from "react";
import axios from "axios";
import Descriptions from "./descriptions";
import { ClimbingBoxLoader } from "react-spinners";
import SingleImage from "./singleImage";
import AddToCart from "./addToCart";
import SingleComments from "../../singleComments/singleComments";
import toast from "react-hot-toast";
import { convertToPersianNumber, products } from "../../data";
import { User } from "../../Context/UserContext";
import Title from "../../Home/components/Titles";
import Popular from "../../Home/components/Popular";

export default function SingleProductPage() {
  const { id } = useParams();
  const [productInfo, setProductInfo] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const { APIproducts } = useContext(User);

  useEffect(() => {
    async function getProduct() {
      try {
        const response = await axios.get(
          `https://dummyjson.com/products/${id}`,
        );
        setProductInfo(response.data);
        console.log(response.data);
      } catch (error) {
        console.log(error);
        toast.error("محصول پیدا نشد. دوباره تلاش کنید.");
      } finally {
        setIsLoading(false);
      }
    }

    getProduct();
  }, [id]);

  return (
    <>
      <Headers productInfo={productInfo} />

      {isLoading ? (
        <div className="h-screen flex justify-center items-center">
          <ClimbingBoxLoader color="#251b3b" size={29} speedMultiplier={1.05} />
        </div>
      ) : (
        <main className="flex flex-col mx-3 my-15 lg:my-7 lg:mx-20 gap-5">
          {/* عکس و اطلاعات محصول */}
          <section
            className="
         flex flex-col lg:flex-row
          gap-3 lg:gap-2 items-stretch
          mb-5 lg:mb-10
          "
          >
            {/* عکس */}
            <SingleImage productInfo={productInfo} />

            {/* بخش وسط */}

            <Descriptions productInfo={productInfo} />

            {/* بخش سبد خرید*/}

            <AddToCart productInfo={productInfo} />
          </section>

          {/* نظرات */}
          <section
            className="bg-main
          rounded-2xl flex flex-col items-start
           px-3 py-4 
           sm:px-5 lg:px-10 lg:py-5 
           gap-1 lg:gap-5"
          >
            <div className="flex flex-row w-full items-center gap-3">
              <h3 className="text-white text-xl sm:text-2xl lg:text-3xl w-auto lg:w-58 shrink-0">
                نظرات مشتریان
              </h3>
              <div className="w-full h-[1px] bg-gray-300/40"></div>
            </div>

            <SingleComments productInfo={productInfo} />
          </section>

          {/* لوگو ها */}
          <div className="flex flex-row justify-between mx-7 my-5 lg:mx-60 lg:my-10">
            <img
              src="/images/fast delivery.png"
              alt=""
              className=" w-18 h-18 lg:h-26 lg:w-26 "
            />
            <img
              src="/images/safe payment.png"
              alt=""
              className="w-18 h-18 lg:h-26 lg:w-25"
            />

            <img
              src="/images/trust.png"
              alt=""
              className="w-18 h-18 lg:h-26 lg:w-26"
            />
          </div>

          {/* محصولات دیگر */}
          <div className="bg-main flex flex-col lg:gap-3 px-1 py-5 md:p-5 lg:mb-5 border-2 border-gray-400 rounded-3xl">
            <Title title={"محصولات مرتبط"} color={"white"} />
            <div
              className="flex flex-row gap-1 overflow-x-auto scrollbar-none md:gap-5 select-none"
              onMouseDown={(e) => {
                if (e.button !== 0) return;

                const container = e.currentTarget;

                container.isDragging = true;
                container.hasMoved = false;
                container.startX = e.clientX;
                container.scrollStart = container.scrollLeft;
              }}
              onMouseMove={(e) => {
                const container = e.currentTarget;

                if (!container.isDragging) return;

                const distance = e.clientX - container.startX;

                if (Math.abs(distance) > 5) {
                  container.hasMoved = true;
                }

                if (container.hasMoved) {
                  e.preventDefault();
                  container.scrollLeft = container.scrollStart - distance;
                }
              }}
              onMouseUp={(e) => {
                const container = e.currentTarget;

                if (container.hasMoved) {
                  container.preventClick = true;
                }

                container.isDragging = false;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.isDragging = false;
              }}
              onClickCapture={(e) => {
                const container = e.currentTarget;

                if (container.preventClick) {
                  e.preventDefault();
                  e.stopPropagation();
                  container.preventClick = false;
                }
              }}
              onDragStart={(e) => e.preventDefault()}
            >
              {APIproducts.filter((item) => {
                return item.category === productInfo.category;
              }).map((item) => {
                return (
                  <Popular
                    id={item.id}
                    key={item.id}
                    brand={item.brand}
                    image={item.images[0]}
                    name={item.title}
                    price={convertToPersianNumber(item.price * 100000)}
                  />
                );
              })}
            </div>
          </div>
        </main>
      )}

      <Footer />
    </>
  );
}
