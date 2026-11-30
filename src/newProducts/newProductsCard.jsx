import { useState } from "react";
import { Link } from "react-router";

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
      className="relative text-center max-w-[19%] w-[19%] grow text-gray-800 flex flex-col items-center gap-2 max-h-[30rem] bg-white border-main  border-4 rounded-2xl py-2 px-4 hover:cursor-pointer hover:bg-hover-main hover:scale-105 duration-300"
    >
      <img
        className="w-[50%] h-[40%] rounded-2xl object-cover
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
      <p className="text-green-600 font-[500] text-[1rem]">
        موجودی: {quantity}
      </p>
      <button
        onClick={() => setLike(!like)}
        className="flex absolute top-4 left-7 hover:cursor-pointer"
      >
        <img
          className="w-8 "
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
