import { useState } from "react";
import { Link } from "react-router";

function Popular({
  name,
  price,
  category,
  brand,
  rating,
  description,
  image,
  id,
}) {
  const [like, setLike] = useState(false);

  return (
    <Link
      to={`/product/${id}`}
      className="relative w-[18%] grow max-w-[19%] text-gray-800 flex flex-col items-center gap-2 bg-white border-main border-4 rounded-2xl pt-2 px-4 hover:cursor-pointer hover:bg-hover-main hover:scale-105 duration-300"
    >
      <img
        className="w-[70%] h-[40%] rounded-2xl"
        draggable={false}
        src={image}
        alt={image}
      />
      <h5 className="text-[17px] text-center">{category}</h5>
      <h4 className="text-[20px] font-[600]">{name}</h4>
      <p className="font-[500] text-[17px]">برند: {brand}</p>
      <p className="">{rating}</p>
      <p className="font-bold text-2xl">{price} تومان</p>
      <p className="text-gray-600 text-center">{description}</p>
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
export default Popular;
