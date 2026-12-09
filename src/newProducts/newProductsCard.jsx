import { useState } from "react";
import { Link } from "react-router";
import { motion } from "framer-motion";

export default function NewProductsCard({
  name,
  price,
  oldPrice,
  category,
  brand,
  rating,
  image,
  quantity,
  id,
}) {
  const [like, setLike] = useState(false);

  return (
    <Link
      to={`/product/${id}`}
      className="relative text-center
w-[170px] sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)]
lg:w-[calc(25%-12px)] xl:w-[calc(20%-13px)]
grow-0 shrink-0 min-w-0
h-[270px] sm:h-[27rem] md:h-[26rem] lg:h-[32rem] xl:h-[28rem]
text-gray-800 flex flex-col items-center justify-between
bg-white border-main border-4 rounded-2xl
py-3 px-3 sm:px-4
hover:cursor-pointer hover:bg-hover-main hover:scale-[1.02] duration-300"
    >
      <img
        className="w-30 h-27 lg:w-60 lg:h-55 rounded-2xl object-cover"
        draggable={false}
        src={image}
        alt={name}
      />
      <h5 className="text-[14px] lg:text-[15px]">{category}</h5>
      <h4 className="text-[13px] lg:text-[20px] font-[600]">
        {name} {brand}
      </h4>
      <p className="text-[13px] lg:text-[18px] absolute top-26 right-3 lg:top-53 lg:right-7 font-semibold">
        {rating}
      </p>
      <p className="text-[13px] lg:text-lg line-through text-gray-400">
        {oldPrice} تومان
      </p>
      <p className="text-[14px] lg:text-lg font-bold text-xl">{price} تومان</p>
      <p className="text-green-600 font-[400] text-[13px] lg:text-[15px]">
        موجودی: {quantity}
      </p>
      <button
        onClick={(event) => {
          setLike(!like);
          event.preventDefault();
          event.stopPropagation();
        }}
        className="flex absolute top-3 left-3 lg:top-5 lg:left-5 hover:cursor-pointer"
      >
        <img
          className="w-8 lg:w-10 "
          src={
            like
              ? "/icons/favorite_28dp_EA3323_FILL1_wght500_GRAD0_opsz24.svg"
              : "/icons/favorite_28dp_000_FILL0_wght300_GRAD0_opsz24.svg"
          }
          alt=""
        />
      </button>
    </Link>
  );
}
