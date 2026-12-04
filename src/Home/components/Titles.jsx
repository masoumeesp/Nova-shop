import { SlArrowLeft } from "react-icons/sl";
import { Link } from "react-router";

function Title({ title, img, color }) {
  return (
    <div
      className={`flex flex-row justify-between items-center border-b-2 border-${color}/20 pb-2 md:pb-3 px-2 w-[20rem] w-full mb-3`}
    >
      <h3
        className={`text-2xl sm:text-xl md:text-2xl te font-bold text-${color} flex flex-row items-center gap-1`}
      >
        {title}
        <img src={img} alt="" className={`w-7 sm:w-6 md:w-8 lg:w-9`} />
      </h3>

      <Link
        to={"all-products"}
        className={`text-${color} text-sm lg:text-2xl  sm:text-xl md:text-xl  text-${color} flex flex-row items-center`}
      >
        همه محصولات <SlArrowLeft />
      </Link>
    </div>
  );
}

export default Title;
