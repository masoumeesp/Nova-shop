import { useParams } from "react-router";
import Headers from "../../Titles/headers/headers";
import Footer from "../../Home/components/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import Descriptions from "./descriptions";
import { ClimbingBoxLoader } from "react-spinners";
import SingleImage from "./singleImage";
import AddToCart from "./addToCart";
import SingleComments from "../../singleComments/singleComments";
import toast from "react-hot-toast";

export default function SingleProductPage() {
  const { id } = useParams();
  const [productInfo, setProductInfo] = useState({});
  const [isLoading, setIsLoading] = useState(true);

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
        <main className="flex flex-col my-15 lg:my-7 gap-5">
          {/* عکس و اطلاعات محصول */}
          <section
            className=" px-4 sm:px-6 lg:px-10
          
         flex flex-col lg:flex-row
          gap-3 lg:gap-2 items-stretch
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
            className="bg-main mx-3 sm:mx-5 lg:mx-10 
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
        </main>
      )}

      <Footer />
    </>
  );
}
