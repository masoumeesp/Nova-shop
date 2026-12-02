import { useState } from "react";
import { Link } from "react-router";

function NewArrivalCard({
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
      className="items-center relative
       min-w-[90px] md:min-w-[20%]
        max-h-45 md:max-h-[25rem] lg:min-h-[480px]
         text-gray-800 flex flex-col
          gap-[2px] md:gap-3
           bg-white border-main border-4 
           rounded-lg md:rounded-2xl 
           py-[4px] md:pt-2 px-0 md:px-2 
           hover:cursor-pointer hover:bg-hover-main duration-300"
    >
      <img
        className="w-10 object-cover sm:w-12 md:w-14 lg:w-45 h-15 md:h-18 lg:h-50 rounded-2xl"
        draggable={false}
        src={image}
        alt={name}
      />
      <h5 className="text-[5px] md:text-[15px] lg:text-20">{category}</h5>
      <h4 className="text-[6px] md:text-[19px] lg:text-xl font-[600] text-center">
        {name}
      </h4>
      <p className="font-[500] text-[7px] md:text-[15px] lg:text-20">
        برند: {brand}
      </p>
      <p className="text-[6px] lg:text-[17px]">{rating}</p>
      <p className="text-[7px] md:text-lg lg:text-xl line-through text-gray-400">
        {oldPrice} تومان
      </p>
      <p className="font-bold text-[8px] md:text-2xl lg:text-2xl">
        {price} تومان
      </p>
      <p className="text-green-600 font-[500] text-[8px] md:text-md lg:text-lg">
        موجودی: {quantity}
      </p>
      <button
        onClick={() => setLike(!like)}
        className="flex absolute top-1 left-1 md:top-4 md:left-7 lg:top-4 lg:left-7 hover:cursor-pointer"
      >
        <img
          className="w-4 md:w-8 lg:w-8"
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

export default NewArrivalCard;
