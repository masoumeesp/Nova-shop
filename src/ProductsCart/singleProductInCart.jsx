import { Link } from "react-router";

export default function SingleProductINCart({
  image,
  id,
  oldShownPrice,
  quantity,
  ShownPrice,
  title,
  deleteProduct,
}) {
  return (
    <Link
      to={`/product/${id}`}
      className="flex flex-col lg:flex-row items-center justify-between 
    border-2 border-gray-200 
    rounded-md lg:rounded-xl
    px-3 py-3 gap-3
    lg:py-1 lg:pr-5 lg:pl-10
    bg-white"
    >
      <div className="flex flex-row gap-3 lg:gap-10 items-center w-full lg:w-auto">
        <img
          src={image}
          alt={title}
          className="w-16 h-16 lg:w-20 lg:h-20 shrink-0"
        />

        {/* عنوان و تعداد */}
        <div className="text-sm lg:text-xl min-w-0">
          <h5 className="font-bold break-words">{title}</h5>
          <p className="">
            تعداد : <span className="text-main font-bold">{quantity}</span>
          </p>
        </div>
      </div>

      {/* قیمت ها */}
      <div className="lg:text-xl flex flex-row items-center gap-2 lg:gap-5 flex-wrap">
        <p className="text-xs sm:text-sm lg:text-lg text-gray-400 line-through">
          {oldShownPrice} تومان
        </p>
        <p className="text-green-500 font-semibold text-sm lg:text-xl">
          {ShownPrice} تومان
        </p>
      </div>
    </Link>
  );
}
