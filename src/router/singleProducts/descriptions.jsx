export default function Descriptions({ productInfo }) {
  return (
    <div className="w-full lg:w-[40%] border border-main/20 rounded-[28px] grow bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-6 sm:p-8 flex flex-col gap-10 text-lg leading-relaxed hover:shadow-[0_12px_30px_rgba(120,80,200,0.10)] transition-all duration-300">
      {/* عنوان */}
      <div className="border-b border-gray-100 pb-5">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-800 leading-relaxed">
          {productInfo.title}
        </h2>
      </div>

      {/* برند و دسته بندی و امتیاز */}
      <div className="flex flex-wrap gap-x-7 gap-y-4 text-base sm:text-lg">
        <h3 className="text-gray-500">
          دسته بندی:
          <span className="text-main font-semibold mr-1">
            {productInfo.category}
          </span>
        </h3>
        <h3 className="text-gray-500">
          برند:
          <span className="text-main font-semibold mr-1">
            {productInfo.brand}
          </span>
        </h3>
        <h3 className="text-gray-500 flex items-center gap-1">
          امتیاز کاربران:
          <span className="text-amber-500 font-bold mr-1">
            ★ {productInfo.rating}
          </span>
        </h3>
      </div>

      {/* توصیفات */}
      <div className="bg-bg rounded-2xl p-5">
        <p className="text-base sm:text-lg text-gray-600 leading-9">
          <span className="font-bold text-gray-800">مشخصات محصول : </span>
          {productInfo.description}
        </p>
      </div>

      {/* ابعاد و گارانتی */}
      <div className="flex flex-col gap-10 border-b border-gray-100 pb-6">
        <div className="flex flex-col gap-4">
          <p className="font-bold text-gray-800 text-lg">ابعاد محصول :</p>

          <div className="flex flex-row flex-wrap gap-4 items-center text-base sm:text-lg text-gray-500">
            <p> عرض : {productInfo.dimensions.width}</p>
            <p> طول : {productInfo.dimensions.depth}</p>
            <p>ارتفاع : {productInfo.dimensions.height}</p>
            <p>وزن :‌ {productInfo.weight * 100} گرم</p>
          </div>
        </div>

        <p className="text-base sm:text-lg text-main font-[700]">
          <span className="font-bold text-gray-800">گارانتی : </span>
          {productInfo.warrantyInformation}
        </p>
      </div>
    </div>
  );
}
