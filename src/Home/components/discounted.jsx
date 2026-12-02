import { useState } from "react";
import { Link } from "react-router";

function Discounted({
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
      className="relative text-center  max-h-45  md:max-h-[30rem]  min-w-[33%] md:min-w-[20%]  text-gray-800 flex flex-col items-center gap-[2px] md:gap-2 bg-main rounded-2xl pt-[2px] md:pt-2 px-0 md:px-2  text-white hover:cursor-pointer hover:bg-[#5c3a9b] duration-300 "
    >
      <img
        className="w-[60%] h-[40%] rounded-2xl object-cover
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
      <span className="absolute bg-red-500 px-3 py-4 rounded-tr-2xl rounded-bl-2xl top-0 right-0 font-bold text-2xl">
        {discount}%
      </span>
      <button
        onClick={() => setLike(!like)}
        className="flex absolute top-4 left-7 hover:cursor-pointer"
      >
        <img
          className="w-8 "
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
export default Discounted;
