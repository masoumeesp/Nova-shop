import { useState } from "react";
import { Link } from "react-router";

export default function DiscountedCard({
  name,
  price,
  oldPrice,
  category,
  brand,
  rating,
  image,
  discount,
  id,
}) {
  const [like, setLike] = useState(false);

  return (
    <Link
      to={`/product/${id}`}
      className="relative text-center
w-[170px]
lg:w-[calc(25%-12px)] xl:w-[calc(20%-13px)]
grow shrink-0 min-w-0
h-[260px] sm:h-[27rem] md:h-[26rem] lg:h-[32rem] xl:h-[28rem]
text-gray-800 flex flex-col items-center justify-between
bg-white border-main border-4 rounded-2xl
py-5 px-3 sm:px-4
hover:cursor-pointer hover:bg-hover-main hover:scale-[1.02] duration-300"
    >
      <img
        className="w-30 h-27 lg:w-60 lg:h-55 rounded-2xl object-cover
        "
        draggable={false}
        src={image}
        alt={name}
      />
      <h5 className="text-[14px] lg:text-[15px]">{category}</h5>
      <h4 className="text-[13px] lg:text-[20px] font-[600]">{name}</h4>
      <p className=" text-[13px] font-[500] lg:text-[15px]">برند: {brand}</p>
      <p className="text-[13px] lg:text-[18px] absolute top-27 right-3 lg:top-54 lg:right-7 font-semibold ">
        {rating}
      </p>
      <p className="text-[13px] lg:text-lg line-through text-gray-400">
        {oldPrice} تومان
      </p>
      <p className="text-[14px] lg:text-lg font-bold text-xl">{price} تومان</p>
      <span className="absolute bg-red-500 lg:px-3 px-2 py-[8px] lg:py-4 rounded-tr-xl rounded-bl-2xl top-0 right-0 font-bold text-[15px] lg:text-2xl text-white">
        {discount}%
      </span>
      <button
        onClick={(event) => {
          setLike(!like);
          event.preventDefault();
          event.stopPropagation();
        }}
        className="flex absolute top-5 left-7 hover:cursor-pointer "
      >
        <img
          className="w-8 lg:w-10 "
          src={
            like
              ? "/icons/favorite_28dp_EA3323_FILL1_wght500_GRAD0_opsz24.svg"
              : "public/icons/favorite_28dp_000_FILL0_wght300_GRAD0_opsz24.svg"
          }
          alt=""
        />
      </button>
    </Link>
  );
}
