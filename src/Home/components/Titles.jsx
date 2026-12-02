function Title({ title, img }) {
  return (
    <div className=" border-b-2 border-main/20 pb-2 md:pb-3 px-2 w-[20rem] w-full mb-3">
      <h3
        className={`text-sm sm:text-xl md:text-2xl te font-bold text-main flex flex-row items-center gap-2`}
      >
        {title}
        <img src={img} alt="" className={`w-4 sm:w-6 md:w-8 lg:w-9`} />
      </h3>
    </div>
  );
}

export default Title;
