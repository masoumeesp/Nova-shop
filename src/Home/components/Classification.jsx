function Classification({ title, img }) {
  return (
    <div className="bg-white flex flex-row justify-between items-center p-5 grow max-w-[25%]  w-[20%] rounded-3xl border-1 border-[#E9E5F2] hover:bg-hover-main duration-300 hover:cursor-pointer hover:text-white hover:border-1 hover:bordaer-[#E9E5F2] hover:shadow-xl hover:-translate-y-1.5">
      <h3 className="text-main font-[600] text-[30px] mr-3 ">{title}</h3>
      <img src={img} alt={title} className="w-[40%] rounded-4xl" />
    </div>
  );
}

export default Classification;
