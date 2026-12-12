import { useContext, useState } from "react";
import SignWindow from "./signWindow";
import { User } from "../Context/UserContext";

export default function LogWindow({ isLogIn }) {
  const { isLogWindowOpen, setIsLogWindowOpen, setIsSignWindowOpen } =
    useContext(User);
  const [isShown, setIsShown] = useState(false);
  console.log(isShown);

  return (
    <>
      {/* لینک باز کردن Modal */}
      <button
        onClick={() => setIsLogWindowOpen(true)}
        className={`hover:text-gray-400 text-white hidden ${!isLogIn && "sm:flex"} duration-300 whitespace-nowrap cursor-pointer`}
      >
        ورود/ثبت نام
      </button>

      {/* Modal */}
      {isLogWindowOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/50 
          flex items-center justify-center p-4"
          onClick={() => setIsLogWindowOpen(false)}
        >
          {/* محتوای وسط صفحه */}
          <div
            className="relative w-150 h-auto
            bg-white rounded-2xl shadow-2xl
            p-5 lg:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            {/* محتوای کامپوننت */}
            {/* عنوان */}
            <h2 className="text-3xl font-bold text-main text-center mb-5">
              ورود به حساب
            </h2>

            {/* شماره تماس و پسورد */}

            <div className="flex flex-col items-center gap-3 bg-main rounded-xl w-full lg:px-10 lg:py-5">
              {" "}
              <form action="" className="flex flex-col gap-5">
                {/* شماره تماس */}
                <div className="flex flex-col items-start gap-3 text-white w-full">
                  <label htmlFor="" className="text-2xl">
                    شماره تماس
                  </label>
                  <input
                    dir="rtl"
                    type="tel"
                    className="bg-white text-secondary lg:w-80 lg:h-10 rounded-lg lg:px-3 lg:py-4 outline-none focus:bg-hover-main"
                    placeholder="شماره تماس خود را وارد کنید"
                    required
                  />
                </div>

                {/* پسورد */}
                <div className="flex flex-col items-start gap-3 text-white">
                  <label htmlFor="" className="text-2xl">
                    رمز عبور
                  </label>

                  <div className="relative">
                    <input
                      type={`${isShown ? "text" : "password"}`}
                      className="bg-white text-secondary lg:w-80 lg:h-10 rounded-lg lg:px-3 lg:py-4 outline-none focus:bg-hover-main"
                      placeholder="رمز عبور خود را وارد کنید"
                      required
                    />

                    {/*  آیکون چشم تایید*/}
                    <button
                      className="absolute top-[50%] -translate-y-[50%] left-2 w-7 h-7 cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsShown(!isShown);
                      }}
                    >
                      <img
                        src={`${
                          isShown
                            ? "/icons/visibility_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                            : "/icons/visibility_off_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                        }`}
                        className=""
                      />
                    </button>
                  </div>
                </div>

                {/* دکمه ورود به حساب */}

                <button
                  type="submit"
                  className="bg-hover-main text-main font-bold rounded-lg w-full
                   lg:mt-5 lg:py-2
                   cursor-pointer hover:bg-[#d3c2ea] duration-300
                  "
                >
                  ورود به حساب
                </button>
              </form>
              {/*  قبلاً حساب کاربری ساخته‌اید؟ */}
              <p className="lg:text-md text-hover-main">
                از قبل حساب کاربری ندارید؟{" "}
                <button
                  className="text-white hover:text-[#d3c2ea] cursor-pointer duration-300"
                  onClick={() => {
                    setIsSignWindowOpen(true);
                    setIsLogWindowOpen(false);
                  }}
                >
                  ثبت نام کنید
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
