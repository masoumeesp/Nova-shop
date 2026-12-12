import { useContext, useState } from "react";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";
import { User } from "../Context/UserContext";
import SingleProductINCart from "./singleProductInCart";
import { convertToPersianNumber } from "../data";
import { SlArrowDown, SlArrowUp } from "react-icons/sl";

export default function ProductsCartPage() {
  const { cartProducts } = useContext(User);
  const [showDiscountInput, setShowDiscountInput] = useState(false);
  console.log(cartProducts);

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.oldRealPrice * item.quantity,
    0,
  );

  const shownTotalPrice = convertToPersianNumber(totalPrice);

  const totalDiscountedPrice = cartProducts.reduce(
    (total, item) => total + item.realPrice * item.quantity,
    0,
  );

  const shownTotalDiscountedPrice =
    convertToPersianNumber(totalDiscountedPrice);

  const discount = totalPrice - totalDiscountedPrice;

  const shownDiscount = convertToPersianNumber(discount);

  return (
    <>
      <Headers />

      <main
        className="my-15 mb-10 mx-3 
      lg:mx-10 lg:my-3
       gap-7
        lg:py-5 lg:px-5 rounded-xl
        flex flex-col lg:flex-row items-center lg:gap-20"
      >
        {/* بخش راست و محصولات */}
        <div className="flex-2 flex flex-col bg-main rounded-2xl gap-3  px-3 py-3 lg:gap-5 lg:px-5 lg:py-5">
          {/* عنوان سبد خرید */}
          <h1 className="lg:text-3xl text-xl text-white flex flex-row gap-1">
            سبد خرید{" "}
            <img
              src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
              alt=""
              className=""
            />
          </h1>

          {/* کانتینر محصولات */}
          {cartProducts.length === 0 ? (
            <div className="w-80 lg:px-0 py-5 flex flex-row items-center justify-start">
              <p className="text-white text-lg text-right w-full">
                سبد خرید شما خالی است.
              </p>
            </div>
          ) : (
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
          )}
        </div>

        {/* بخش چپ و ادامه خرید */}

        <div className="w-full flex-1 flex flex-col gap-4">
          {/* صورت حساب */}
          <div
            className="w-full bg-hover-main flex flex-col items-stretch justify-start rounded-2xl 
    px-4 py-4 gap-5 
    lg:px-5 lg:py-5"
          >
            <h4 className="text-xl lg:text-2xl font-bold text-center">
              صورت حساب
            </h4>

            <div className="flex flex-row items-center justify-between gap-2">
              <p className="text-sm lg:text-base">قیمت محصولات : </p>
              <p className="text-sm lg:text-base whitespace-nowrap">
                {cartProducts.length === 0 ? "۰" : shownTotalPrice} تومان
              </p>
            </div>

            <div className="flex flex-row items-center justify-between gap-2">
              <p className="text-sm lg:text-base">هزینه ارسال :</p>
              <p className="text-sm lg:text-base whitespace-nowrap">
                مرحله بعد
              </p>
            </div>

            <div className="flex flex-row items-center justify-between gap-2">
              <p className="text-sm lg:text-base">تخفیف محصولات :‌ </p>
              <p className="text-sm lg:text-base whitespace-nowrap">
                {cartProducts.length === 0 ? "۰" : shownDiscount} تومان
              </p>
            </div>

            <div className="flex flex-row items-center justify-between gap-2">
              <p className="text-sm lg:text-base">کد تخفیف : </p>
              <p className="text-sm lg:text-base whitespace-nowrap">۰ تومان</p>
            </div>

            <div className="flex flex-row items-center justify-between gap-2 border-t border-white/90 pt-4">
              <p className="text-sm lg:text-base font-bold">
                مبلغ قابل پرداخت :{" "}
              </p>
              <p className="text-sm lg:text-base font-bold whitespace-nowrap">
                {cartProducts.length === 0 ? "۰" : shownTotalDiscountedPrice}{" "}
                تومان
              </p>
            </div>

            <button
              className="bg-main text-white text-xl w-full cursor-pointer hover:bg-secondary duration-300 active:bg-secondary
             py-2 rounded-lg 
             lg:py-3 lg:rounded-xl lg:mt-4"
            >
              ادامه و ثبت آدرس
            </button>
          </div>

          {/* باکس کد تخفیف */}
          <div className="w-full bg-hover-main rounded-2xl p-4 lg:p-5 flex flex-col gap-4">
            {/* عنوان */}
            <button
              type="button"
              onClick={() => setShowDiscountInput((prev) => !prev)}
              className="flex flex-row items-center justify-between w-full cursor-pointer"
            >
              <div className="flex flex-row items-center gap-2">
                <span className="text-2xl">🎁</span>
                <h4 className="text-black font-bold text-base lg:text-lg">
                  کد تخفیف دارید؟
                </h4>
              </div>

              <span className="text-black text-xl">
                {showDiscountInput ? <SlArrowDown /> : <SlArrowUp />}
              </span>
            </button>

            {/* ورودی کد تخفیف */}
            {showDiscountInput && (
              <div className="flex flex-row items-center gap-2">
                <input
                  type="text"
                  placeholder="کد تخفیف را وارد کنید"
                  dir="rtl"
                  className="w-full min-w-0 bg-white rounded-xl px-3 py-3 text-sm outline-none focus:ring-2 focus:ring-purple-300 placeholder:text-gray-400"
                />

                <button
                  type="button"
                  className="shrink-0 bg-white text-main font-bold text-sm px-5 py-3 rounded-xl hover:bg-main hover:text-white transition duration-500 cursor-pointer"
                >
                  اعمال
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
