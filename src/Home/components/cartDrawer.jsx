import { useContext, useEffect, useState } from "react";
import { User } from "../../Context/UserContext";
import { Link } from "react-router";

export default function CartDrawer({ cartQuantity, productInfo }) {
  const [isOpen, setIsOpen] = useState(false);
  const { cartProducts, setCartProducts } = useContext(User);

  // مجموع تعداد محصولات
  const totalQuantity = cartProducts.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  // مبلغ کل
  const totalDiscountedPrice = cartProducts.reduce(
    (total, item) => total + item.realPrice * item.quantity,
    0,
  );

  const totalPrice = cartProducts.reduce(
    (total, item) => total + item.oldRealPrice * item.quantity,
    0,
  );

  // حذف محصول
  function deleteProduct(id) {
    setCartProducts((prev) => prev.filter((item) => item.id !== id));
  }

  useEffect(() => {
    if (!isOpen) return;

    const scrollY = window.scrollY;

    document.body.style.position = "fixed";
    document.body.style.top = `-${scrollY}px`;
    document.body.style.left = "0";
    document.body.style.right = "0";
    document.body.style.width = "100%";

    return () => {
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.left = "";
      document.body.style.right = "";
      document.body.style.width = "";

      window.scrollTo(0, scrollY);
    };
  }, [isOpen]);

  return (
    <>
      {/* آیکون سبد خرید */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative cursor-pointer flex flex-row items-center gap-1 text-center order-2 lg:order-1"
      >
        <img
          src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
          alt=""
          className="w-8"
        />

        <span className="absolute bottom-0 right-0 bg-red-500 w-4 h-4 text-center text-[13px] rounded-sm">
          {cartQuantity}
        </span>
      </button>

      {/* پس زمینه تیره */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-[100]"
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 left-0 z-[100] h-dvh w-[85%] sm:w-[400px]
bg-white shadow-2xl transition-transform duration-300
flex flex-col overflow-hidden overscroll-none
${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Header */}
        <div className="shrink-0 flex items-center justify-between p-5 bg-secondary text-white">
          <h2 className="text-xl font-bold">سبد خرید ({totalQuantity})</h2>

          <button
            onClick={() => setIsOpen(false)}
            className="text-2xl cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Products */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 flex flex-col gap-4">
          {cartProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center flex-1 gap-4 text-gray-400">
              <img
                src="/icons/shopping_cart_26dp_FFF_FILL0_wght400_GRAD0_opsz24.svg"
                alt=""
                className="w-16 opacity-30"
              />
              <p>سبد خرید شما خالی است.</p>
            </div>
          ) : (
            cartProducts.map((item) => (
              <Link
                to={`/product/${item.id}`}
                onClick={() => setIsOpen(false)}
                key={item.id}
                className="flex items-center gap-3 border border-gray-200 rounded-xl p-3"
              >
                {/* تصویر */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-20 h-20 object-contain"
                />

                {/* اطلاعات محصول */}
                <div className="flex-1 flex flex-col gap-2 min-w-0">
                  <p className="font-bold text-sm line-clamp-2 text-black">
                    {item.title}
                  </p>

                  <p className="text-gray-400 line-through font-bold text-xs">
                    {item.oldShownPrice} تومان
                  </p>

                  <p className="text-main font-semibold text-sm">
                    {item.shownPrice} تومان
                  </p>
                </div>

                {/* حذف */}
                <div className="flex flex-col lg:flex-row items-center gap-0 lg:gap-1">
                  <p className="text-gray-500 text-sm">
                    تعداد: {item.quantity}
                  </p>
                  <button
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();

                      deleteProduct(item.id);
                    }}
                    className="cursor-pointer p-2"
                  >
                    <img
                      src="/icons/delete_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                      alt="حذف"
                      className="w-7 p-1 bg-main rounded-lg"
                    />
                  </button>
                </div>
              </Link>
            ))
          )}
        </div>

        {/* Footer */}
        {cartProducts.length > 0 && (
          <div className="shrink-0 border-t p-5 flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <span className="font-bold text-gray-600">مبلغ کل:</span>

              <div className="flex flex-col items-start gap-1">
                <span className="text-red-400 line-through text-md ">
                  {totalPrice.toLocaleString("fa-IR")} تومان{" "}
                </span>

                <span className="text-green-600 font-extrabold">
                  {totalDiscountedPrice.toLocaleString("fa-IR")} تومان
                </span>
              </div>
            </div>

            <Link
              to={"/products-cart"}
              className="text-center bg-main text-white py-4 rounded-xl font-bold cursor-pointer hover:opacity-90 transition"
            >
              ادامه خرید
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
