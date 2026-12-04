import { useState } from "react";
import { Link } from "react-router";

function NewArrivalCard({ name, price, oldPrice, brand, image, id }) {
  const [like, setLike] = useState(false);

  return (
    <Link
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      to={`/product/${id}`}
      className="items-center relative
       min-w-[150px] md:min-w-[20%]
        h-[240px] md:h-[25rem] lg:min-h-[400px]
         text-gray-800 flex flex-col justify-between
          gap-[2px] md:gap-3
           bg-white border-main border-4 
           rounded-lg md:rounded-2xl 
           px-0 md:px-2 py-4
           hover:cursor-pointer hover:bg-hover-main duration-300"
    >
      <img
        className="w-28 object-cover sm:w-12 md:w-14 lg:w-55
         h-25 md:h-18 lg:h-[200px] rounded-2xl"
        draggable={false}
        src={image}
        alt={name}
      />

      <h4 className="text-[14px] md:text-[19px] lg:text-xl font-[600] text-center">
        {name}
      </h4>

      <p className="font-[500] text-[13px] md:text-[15px] lg:text-20">
        برند: {brand}
      </p>

      <p className="text-[13px] md:text-lg lg:text-xl line-through text-gray-400">
        {oldPrice} تومان
      </p>

      <p className="font-bold text-[14px] md:text-2xl lg:text-2xl">
        {price} تومان
      </p>

      <button
        onClick={() => setLike(!like)}
        className="flex absolute top-1 left-1 md:top-4 md:left-7 lg:top-4 lg:left-7 hover:cursor-pointer"
      >
        <img
          className="w-8 md:w-8 lg:w-8"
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
