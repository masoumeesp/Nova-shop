import { convertToShamsi } from "../data";

export default function SingleComments({ productInfo }) {
  console.log(productInfo);

  return (
    // کانتینر کامنت ها
    <div className="flex flex-row justify-between bg-main gap-5 rounded-2xl">
      {productInfo.reviews.map((comment) => {
        return (
          // تک کامنت
          <div className="flex-1 grow bg-white flex flex-col items-start justify-between gap-20 lg:px-5 lg:py-5 rounded-2xl">
            {/* نام و امتیاز */}
            <div className="flex flex-row justify-between items-center lg:gap-20">
              {/* نام */}
              <h5 className="text-xl text-gray-400">{comment.reviewerName}</h5>

              {/* امتیاز */}
              <span className="text-lg flex flex-row justify-end items-center text-green-500">
                امتیاز: {comment.rating} ستاره
                {comment.rating === 5 && "⭐⭐⭐⭐⭐"}
                {comment.rating === 4 && "⭐⭐⭐⭐"}
                {comment.rating === 3 && "⭐⭐⭐"}
                {comment.rating === 2 && "⭐⭐"}
                {comment.rating === 1 && "⭐"}
              </span>
            </div>

            {/* نظر */}
            <p dir="ltr" className="text-2xl">
              {comment.comment}
            </p>

            {/* تاریخ */}
            <span className="text-lg text-gray-400">
              تاریخ ثبت نظر: {convertToShamsi(comment.date)}
            </span>
          </div>
        );
      })}
    </div>
  );
}
