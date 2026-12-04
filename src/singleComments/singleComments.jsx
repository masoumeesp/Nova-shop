import { convertToShamsi } from "../data";

export default function SingleComments({ productInfo }) {
  return (
    // کانتینر کامنت ها
    <div className="w-full flex flex-row flex-wrap justify-between gap-5 bg-main rounded-2xl p-4">
      {productInfo?.reviews?.map((comment, index) => {
        return (
          // تک کامنت
          <div
            key={index}
            className="w-full md:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]
            bg-white flex flex-col justify-between gap-2 lg:gap-8
            px-4 py-5 rounded-2xl"
          >
            {/* نام و امتیاز */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center lg:gap-3">
              {/* نام */}
              <h5 className="text-lg text-gray-500">{comment.reviewerName}</h5>

              {/* امتیاز */}
              <span className="text-sm text-green-500 flex flex-wrap items-center gap-1">
                {comment.rating} از 5<span>{"⭐".repeat(comment.rating)}</span>
              </span>
            </div>

            {/* نظر */}
            <p
              dir="ltr"
              className="text-base md:text-lg leading-8 break-words font-semibold"
            >
              {comment.comment}
            </p>

            {/* تاریخ */}
            <span className="text-sm text-gray-400">
              تاریخ ثبت نظر: {convertToShamsi(comment.date)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
