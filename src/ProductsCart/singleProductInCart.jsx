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
      className="flex flex-row items-center justify-between 
    border-2 border-gray-200 
    rounded-md lg:rounded-xl
    lg:py-1 lg:pl-5
    bg-white"
    >
      <img src={image} alt={title} className="lg:w-20 h-20" />

      <div className="lg:text-xl">
        <h5 className="font-bold">{title}</h5>
        <p className="">
          تعداد : <span className="text-main font-bold">{quantity}</span>
        </p>
      </div>

      <div className="lg:text-xl">
        <p className="lg:text-lg text-gray-400 line-through">
          {oldShownPrice} تومان
        </p>
        <p className="text-green-500 font-semibold">{ShownPrice} تومان</p>
      </div>

      <button className="cursor-pointer" onClick={() => deleteProduct(false)}>
        <img
          src="/icons/delete_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
          alt="حذف"
          className="w-7 p-1 bg-red-600 rounded-lg hover:bg-red-700 duration-200"
        />
      </button>
    </Link>
  );
}
