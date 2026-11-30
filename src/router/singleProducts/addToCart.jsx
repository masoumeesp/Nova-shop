import { useState } from "react";

export default function AddToCart({ productInfo }) {
  const [count, setCount] = useState(0);

  let oldPrice = Math.round(
    (Math.round(productInfo.price * 100000) *
      (Math.round(productInfo.discountPercentage) + 100)) /
      100,
  ).toLocaleString("fa-IR");

  oldPrice = oldPrice.slice(0, -3) + "۰۰۰";

  let newStock = (productInfo.stock * 10) / 100;

  console.log(oldPrice);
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
            {oldPrice.toLocaleString("fa-IR")} تومان
          </p>
        </div>

        <div className="flex flex-wrap justify-between items-center gap-3">
          <p className="text-xl font-bold text-gray-700">قیمت با تخفیف :</p>
          <p className="text-2xl sm:text-2xl font-extrabold text-green-500">
            {Math.round(productInfo.price * 100000).toLocaleString("fa-IR")}{" "}
            تومان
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
          <button
            onClick={() => setCount(count + 1)}
            className="bg-hover-main px-3 py-1 rounded-lg text-black text-3xl cursor-pointer"
          >
            +
          </button>
          <p className="">{count}</p>
          <button
            onClick={() => setCount(Math.max(count - 1, 0))}
            className="bg-hover-main px-3 py-1 rounded-lg text-black text-3xl cursor-pointer"
          >
            -
          </button>
        </div>

        <button className="bg-green-700 w-full py-4 rounded-lg text-white text-xl cursor-pointer">
          افزودن به سبد خرید
        </button>
      </div>
    </div>
  );
}
