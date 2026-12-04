import { useState } from "react";
import { Link } from "react-router";

function Discounted({ name, price, oldPrice, brand, image, discount, id }) {
  const [like, setLike] = useState(false);

  return (
    <Link
      draggable={false}
      onDragStart={(e) => e.preventDefault()}
      to={`/product/${id}`}
      className="relative text-center
       h-[240px] md:max-h-[30rem] lg:min-h-[400px]
        min-w-[150px] md:min-w-[20%]
          text-gray-800 
          flex flex-col items-center justify-between
           bg-white 
           rounded-lg md:rounded-2xl
             px-0 md:px-2 py-4
             text-black hover:cursor-pointer hover:bg-hover-main duration-300"
    >
      <img
        className="w-28 sm:w-12 md:w-14 lg:w-55 h-25 md:h-18 lg:h-50 rounded-lg md:rounded-2xl object-cover"
        draggable={false}
        src={image}
        alt={name}
      />

      <h4 className="text-[14px] md:text-[19px] lg:text-xl font-[500]">
        {name}
      </h4>

      <p className="font-[500] text-[13px] md:text-[17px] lg:text-20">
        برند: {brand}
      </p>

      <p className="text-[13px] md:text-xl lg:text-xl line-through text-gray-400">
        {oldPrice} تومان
      </p>

      <p className="font-bold text-[14px] md:text-2xl lg:text-2xl">
        {price} تومان
      </p>

      <span className="text-white absolute bg-red-500 px-2 md:px-3 py-[8px] md:py-4 rounded-tr-lg rounded-bl-lg top-0 right-0 font-bold text-[15px] md:text-2xl lg:text-2xl">
        {discount}%
      </span>

      <button
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setLike(!like);
        }}
        className="flex absolute top-1 left-3 md:top-4 md:left-7 lg:top-4 lg:left-7 hover:cursor-pointer"
      >
        <img
          className="w-8 md:w-8 lg:w-8"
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
