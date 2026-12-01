function Classification({ title, img }) {
  return (
    <div
      className="
  bg-white flex flex-row justify-between items-center
  w-full sm:w-[calc(50%-8px)] md:w-[calc(33.333%-11px)]
  lg:w-[calc(25%-12px)] xl:w-[calc(20%-13px)]
  grow-0 shrink-0 min-w-0
  h-28 sm:h-32 md:h-36 lg:h-40
  p-3 sm:p-4 md:p-5
  rounded-2xl sm:rounded-3xl
  border border-[#E9E5F2]
  hover:bg-hover-main duration-300 hover:cursor-pointer
  hover:text-white hover:shadow-xl hover:-translate-y-1.5
"
    >
      <h3
        className="
    text-main font-semibold
    text-base sm:text-lg md:text-xl lg:text-2xl xl:text-[30px]
    mr-2 sm:mr-3
    break-words
  "
      >
        {title}
      </h3>

      <img
        src={img}
        alt={title}
        className="w-[35%] sm:w-[38%] md:w-[40%] max-h-full object-contain rounded-2xl"
      />
    </div>
  );
}

export default Classification;
