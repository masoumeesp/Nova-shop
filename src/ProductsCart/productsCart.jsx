import { useContext } from "react";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";
import { User } from "../Context/UserContext";
import SingleProductINCart from "./singleProductInCart";

export default function ProductsCart() {
  const { cartProducts } = useContext(User);
  console.log(cartProducts);

  return (
    <>
      <Headers />

      <main
        className="my-0 mx-3 
      lg:mx-10 lg:my-7
       gap-5 
        lg:py-5 lg:px-5 rounded-xl
        flex flex-row items-center gap-20"
      >
        {/* بخش راست و محصولات */}
        <div className="flex-2 flex flex-col lg:gap-5">
          {/* عنوان سبد خرید */}
          <h1 className="text-3xl text">سبد خرید</h1>

          {/* کانتینر محصولات */}
          <div className="flex flex-col gap-2 ">
            {cartProducts.map((item) => {
              return (
                <SingleProductINCart
                  ShownPrice={item.shownPrice}
                  deleteProduct={item.deleteProduct}
                  id={item.id}
                  image={item.image}
                  oldShownPrice={item.oldShownPrice}
                  quantity={item.quantity}
                  title={item.title}
                />
              );
            })}
          </div>
        </div>

        {/* بخش چپ و ادامه خرید */}

        <div className="flex-1 bg-hover-main">hi</div>
      </main>

      <Footer />
    </>
  );
}
