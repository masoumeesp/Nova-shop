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
w-full sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)]
lg:w-[calc(25%-12px)] xl:w-[calc(20%-13px)]
grow-0 shrink-0 min-w-0
h-[25rem] sm:h-[27rem] md:h-[26rem] lg:h-[32rem] xl:h-[28rem]
text-gray-800 flex flex-col items-center justify-between
bg-white border-main border-4 rounded-2xl
py-5 px-3 sm:px-4
hover:cursor-pointer hover:bg-hover-main hover:scale-[1.02] duration-300"
    >
      <img
        className="w-60 h-60 rounded-2xl object-cover
        "
        draggable={false}
        src={image}
        alt={name}
      />
      <h5 className="text-[15px]">{category}</h5>
      <h4 className="text-[20px] font-[600]">{name}</h4>
      <p className="font-[500] text-[15px]">برند: {brand}</p>
      <p className="">{rating}</p>
      <p className="text-lg line-through text-gray-400">{oldPrice} تومان</p>
      <p className="font-bold text-xl">{price} تومان</p>
      <span className="absolute bg-red-500 px-3 py-4 rounded-tr-xl rounded-bl-2xl top-0 right-0 font-bold text-2xl text-white">
        {discount}%
      </span>
      <button
        onClick={(event) => {
          setLike(!like);
          event.preventDefault();
          event.stopPropagation();
        }}
        className="flex absolute top-5 left-10 hover:cursor-pointer "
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
