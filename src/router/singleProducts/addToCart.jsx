import { use, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { User } from "../../Context/UserContext";

export default function AddToCart({ productInfo }) {
  const [count, setCount] = useState(1);
  const [deleteProduct, setDeleteProduct] = useState(
    localStorage.getItem("deleteProductBtn") || false,
  );
  const { setCartProducts, cartProducts } = useContext(User);

  // تغییر قیمت
  const shownPrice = Math.round(productInfo.price * 100000).toLocaleString(
    "fa-IR",
  );

  const realPrice = Math.round(productInfo.price * 100000);

  const oldShownPrice =
    Math.round(
      (Math.round(productInfo.price * 100000) *
        (Math.round(productInfo.discountPercentage) + 100)) /
        100,
    )
      .toLocaleString("fa-IR")
      .slice(0, -3) + "۰۰۰";

  const oldRealPrice = Math.round(
    (Math.round(productInfo.price * 100000) *
      (Math.round(productInfo.discountPercentage) + 100)) /
      100,
  );

  let newStock = Math.ceil((productInfo.stock * 10) / 100);
  useEffect(() => {
    console.log(cartProducts);
  }, [cartProducts]);

  useEffect(() => {
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
  }, [cartProducts]);

  useEffect(() => {
    localStorage.setItem("deleteProductBtn", deleteProduct);
  }, [deleteProduct]);

  return (
    <div className="w-full lg:w-[15%] lg:grow border border-main/20 rounded-[28px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 lg:p-6 flex flex-col gap-10 hover:shadow-[0_12px_30px_rgba(120,80,200,0.12)] hover:border-main/40 transition-all duration-500">
      {/* لوگو ها */}

      <div className="flex flex-col gap-5">
        <div className="flex flex-row justify-center gap-10">
          {" "}
          <img src="/images/fast delivery.png" alt="" className="w-[30%]" />
          <img src="/images/safe payment.png" alt="" className="w-[30%]" />
        </div>

        <div className="flex flex-row justify-center">
          <img src="/images/trust.png" alt="" className="w-[30%]" />
        </div>
      </div>

      {/* قیمت */}
      <div className="flex flex-col gap-4 bg-main/5 rounded-2xl p-5">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <p className="text-base sm:text-lg text-gray-400">قیمت اصلی :</p>
          <p className="text-base sm:text-lg text-gray-400 line-through">
            {oldShownPrice} تومان
          </p>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3">
          <p className="text-xl font-bold text-gray-700">قیمت با تخفیف :</p>
          <p className="text-2xl sm:text-2xl font-extrabold text-green-500">
            {shownPrice} تومان
          </p>
        </div>
      </div>

      {/* موجودی */}
      <div className="flex flex-wrap justify-between items-center gap-4">
        <div className="flex flex-row gap-2 items-center">
          <img
            src={
              productInfo.availabilityStatus === "In Stock" ||
              productInfo.availabilityStatus === "Low Stock"
                ? "/icons/check_circle_22dp_24CD16_FILL1_wght400_GRAD0_opsz24.svg"
                : "/icons/x_circle_22dp_EA3323_FILL1_wght400_GRAD0_opsz24.svg"
            }
            alt=""
            className="w-7"
          />
          <p
            className={`text-lg sm:text-xl font-bold ${
              productInfo.availabilityStatus === "In Stock" ||
              productInfo.availabilityStatus === "Low Stock"
                ? "text-green-600"
                : "text-red-600"
            }`}
          >
            {productInfo.availabilityStatus === "In Stock" ||
            productInfo.availabilityStatus === "Low Stock"
              ? "موجود"
              : "ناموجود"}
          </p>
        </div>

        <div>
          <p
            className={`text-base sm:text-lg font-medium ${newStock <= 3 ? "text-red-600" : newStock <= 6 ? "text-orange-400" : "text-gray-500"}`}
          >
            {newStock <= 6 && `موجودی در انبار: ${Math.ceil(newStock)}`}
          </p>
        </div>
      </div>

      {/* سبد خرید */}

      <div className="flex flex-col items-center gap-5">
        <div className="flex flex-row gap-7 items-center ">
          {/* اضافه کردن تعداد */}
          <button
            onClick={() => {
              if (count === newStock) {
                toast.error("تعداد محصول انتخاب شده بیشتر از موجودی است.");
                return;
              } else {
                setCount(count + 1);
              }
            }}
            className="bg-hover-main px-3 py-1 rounded-lg text-black text-3xl cursor-pointer"
          >
            +
          </button>

          {/* تعداد */}
          <p className="">{count}</p>

          {/* کم کردن تعداد */}
          <button
            onClick={() => setCount(Math.max(count - 1, 1))}
            className="bg-hover-main px-3 py-1 rounded-lg text-black text-3xl cursor-pointer"
          >
            -
          </button>
        </div>

        <div className="flex flex-row items-center gap-2">
          <button
            onClick={() => {
              setCartProducts((prev) => {
                const existingProduct = prev.find(
                  (item) => item.id === productInfo.id,
                );

                if (existingProduct) {
                  return prev.map((item) =>
                    item.id === productInfo.id
                      ? {
                          ...item,
                          quantity: count,
                        }
                      : item,
                  );
                }

                return [
                  ...prev,
                  {
                    id: productInfo.id,
                    title: productInfo.title,
                    shownPrice,
                    realPrice,
                    image: productInfo.images[0],
                    quantity: count,
                    oldRealPrice,
                    oldShownPrice,
                  },
                ];
              });

              setDeleteProduct(true);
              toast.success("محصول به سبد خرید اضافه شد.");
            }}
            className="bg-green-600 flex-1 px-5 h-15 rounded-lg text-white text-xl cursor-pointer"
          >
            افزودن به سبد خرید
          </button>

          <button
            onClick={() => {
              setDeleteProduct(false);
              setCount(1);
              setCartProducts((prev) => {
                return prev.filter((item) => {
                  return item.id !== productInfo.id;
                });
              });
              toast.error("محصول از سبد خرید حذف شد.");
              console.log(cartProducts);
            }}
            className={`${deleteProduct ? "flex" : "hidden"} bg-red-700 items-center justify-center h-15 px-4 rounded-lg cursor-pointer`}
          >
            <img
              src="/icons/delete_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
              alt="حذف"
              className="w-10 h-10"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
