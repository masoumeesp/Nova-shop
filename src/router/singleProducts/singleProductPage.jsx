import { useParams } from "react-router";
import Headers from "../../Titles/headers/headers";
import Footer from "../../Home/components/Footer";
import { useEffect, useState } from "react";
import axios from "axios";
import Descriptions from "./descriptions";
import { ClimbingBoxLoader } from "react-spinners";
import SingleImage from "./singleImage";
import AddToCart from "./addToCart";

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
        <section
          className=" px-4 sm:px-6 lg:px-10
         py-8 lg:py-12 
         flex flex-col lg:flex-row
          gap-3 lg:gap-2 items-stretch
          mt-20 "
        >
          {/* عکس */}
          <SingleImage productInfo={productInfo} />

          {/* بخش وسط */}

          <Descriptions productInfo={productInfo} />

          {/* بخش سبد خرید*/}

          <AddToCart productInfo={productInfo} />
        </section>
      )}

      <Footer />
    </>
  );
}
