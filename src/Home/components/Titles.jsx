function Title({ title, img }) {
  return (
    <div className=" border-b-2 border-main/20 pb-3 w-[20rem] w-full mb-3">
      <h3
        className={`text-[2.5rem] font-bold text-main flex flex-row items-center gap-2`}
      >
        {title}
        <img src={img} alt="" className={`w-[2.5rem]`} />
      </h3>
    </div>
  );
}

export default Title;
