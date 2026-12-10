import { useContext, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router";
import { User } from "../../Context/UserContext";

export default function MenuDrawer() {
  const [open, setOpen] = useState(false);
  const { isLogIn } = useContext(User);

  return (
    <>
      {/* Hamburger Button */}
      <button
        onClick={() => setOpen(true)}
        className="sm:hidden flex items-center justify-center p-2 text-main cursor-pointer order-1"
        aria-label="باز کردن منو"
      >
        <img
          src="/icons/menu_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
          alt=""
          className=""
        />
      </button>

      {/* Background Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300
          ${open ? "opacity-100 visible" : "opacity-0 invisible"}`}
      />

      {/* Drawer */}
      <div
        dir="rtl"
        className={`fixed top-0 right-0 z-50 h-dvh w-[75%] max-w-[320px]
          bg-main text-white shadow-2xl
          transition-transform duration-300 ease-in-out overflow-y-auto
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/20">
          <h2 className="text-xl font-bold">NovaShop</h2>

          <button
            onClick={() => setOpen(false)}
            aria-label="بستن منو"
            className="p-1 hover:bg-white/15 rounded-lg transition"
          >
            <X size={25} />
          </button>
        </div>

        {/* Menu Options */}
        <nav className="flex flex-col gap-10 p-5 ">
          <Link to={"/"}>صفحه اصلی</Link>

          <Link>{isLogIn ? "پروفایل" : "ورود/ثبت نام"}</Link>
          <Link
            onClick={() => setOpen(false)}
            to={"/categories"}
            className="focus:text-red-500 duration-300 flex flex-row gap-1 shrink-0 items-center"
          >
            دسته بندی ها
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to={"/popular-products"}
            className="focus:text-red-500 duration-300 flex flex-row gap-1 shrink-0 items-center"
          >
            پر فروش ترین ها
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to={"/discounted-products"}
            className="focus:text-red-500 duration-300 flex flex-row gap-1 shrink-0 items-center"
          >
            پیشنهاد های ویژه
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to={"/new-products"}
            className="focus:text-red-500 duration-300 flex flex-row gap-1 shrink-0 items-center"
          >
            محصولات جدید
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to={"/about-us"}
            className="focus:text-red-500 duration-300 flex flex-row gap-1 cursor-pointer shrink-0 items-center"
          >
            درباره ما
          </Link>

          <Link
            onClick={() => setOpen(false)}
            to="/#footer"
            className="focus:text-red-500 duration-300 flex flex-row gap-1 shrink-0 items-center"
          >
            تماس با ما
          </Link>
        </nav>
      </div>
    </>
  );
}
