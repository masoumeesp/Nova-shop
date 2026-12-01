import { useState } from "react";
import { Link } from "react-router";

function Popular({ name, price, category, brand, rating, image, id }) {
  const [like, setLike] = useState(false);

  return (
    <Link
      to={`/product/${id}`}
      className="items-center relative min-w-[20%] max-h-[25rem] text-gray-800 flex flex-col items-center gap-3 bg-white border-main border-4 rounded-2xl pt-2 px-4 hover:cursor-pointer hover:bg-hover-main duration-300"
    >
      <img
        className="w-[70%] h-[40%] rounded-2xl"
        draggable={false}
        src={image}
        alt={image}
      />
      <h5 className="text-[17px]">{category}</h5>
      <h4 className="text-[19px] font-[600] text-center">{name}</h4>
      <p className="font-[500] text-[17px]">برند: {brand}</p>
      <p className="">{rating}⭐</p>
      <p className="font-bold text-2xl">{price} تومان</p>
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
