import { Link } from "react-router";

export default function CategoryDiv() {
  return (
    <div className="relative group shrink-0">
      <Link
        to={"/categories"}
        className="hover:text-gray-400 duration-300 flex flex-row gap-1 items-center"
      >
        دسته بندی ها
        <img
          src="/icons/menu_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
          alt=""
          className="sm:w-4"
        />
      </Link>

      <div className="absolute right-0 top-full translate-x-[20%] pt-2 hidden group-hover:block group-focus-within:block z-[100] w-50">
        <div className="flex flex-col bg-[#251b3b] border border-white/10 rounded-lg p-2 shadow-xl">
          {[
            "موبایل",
            "اکسسوری",
            "لپتاپ",
            "هدفون",
            "اسمارت واچ",
            "ماوس",
            "کیبورد",
            "اسپیکر",
          ].map((category) => (
            <Link
              to={`/categories/${category}`}
              key={category}
              className="text-white text-xl text-right px-4 py-3 rounded-lg hover:bg-white/10 hover:text-purple-300 duration-300"
            >
              {category}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
