function SearchedCard({ name, price, brand }) {
  const formattedPrice = new Intl.NumberFormat("fa-IR").format(price * 100000);

  return (
    <div className="min-h-[80px] flex flex-row justify-between items-center pl-4 pr-0 w-full overflow-hidden  border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:cursor-pointer hover:bg-hover-main hover:shadow-lg">
      {/* Product Information */}
      <div className="flex flex-col gap-3 p-4">
        {/* Name */}
        <h3 className="truncate text-md font-semibold text-gray-800">{name}</h3>

        {/* Brand */}
        <span className="text-md font-medium text-gray-400">{brand}</span>
      </div>

      {/* Price */}
      <div className=" flex items-center justify-between  border-gray-100 pt-3">
        <p className="text-lg font-bold text-purple-700">
          {formattedPrice} <span className="text-xs">تومان</span>
        </p>
      </div>
    </div>
  );
}

export default SearchedCard;
