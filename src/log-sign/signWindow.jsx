import { useContext, useState } from "react";
import { User } from "../Context/UserContext";
import LogWindow from "./logWindow";
import toast from "react-hot-toast";

export default function SignWindow() {
  const {
    isSignWindowOpen,
    setIsSignWindowOpen,
    setIsLogWindowOpen,
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
  } = useContext(User);
  const [isShownPassword, setIsShownPassword] = useState(false);
  const [isShownConfirm, setIsShownConfirm] = useState(false);

  console.log("This" + isSignWindowOpen);

  return (
    <>
      {/* Modal */}
      {/* کانتینر بیرونی تیره */}
      {isSignWindowOpen && (
        <div
          className="fixed inset-0 z-[9999] bg-black/50 
          flex items-center justify-center p-4"
          onClick={() => setIsSignWindowOpen(false)}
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
              ثبت نام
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
                      value={password}
                      onChange={(event) => {
                        setPassword(event.target.value);
                      }}
                      type={`${isShownPassword ? "text" : "password"}`}
                      className="bg-white text-secondary lg:w-80 lg:h-10 rounded-lg lg:px-3 lg:py-4 outline-none focus:bg-hover-main"
                      placeholder="رمز عبور خود را وارد کنید"
                      required
                    />
                    {/* شرط پسورد ۸ کاراکتر */}
                    {password.length < 8 && password.length > 0 && (
                      <p className="text-black text-md">
                        رمز عبور باید حداقل ۸ کاراکتر داشته باشد.
                      </p>
                    )}

                    {/* آیکون چشم */}
                    <button
                      className="absolute top-2 left-2 w-7 h-7 cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsShownPassword(!isShownPassword);
                      }}
                    >
                      <img
                        src={`${
                          isShownPassword
                            ? "/icons/visibility_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                            : "/icons/visibility_off_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                        }`}
                        className=""
                      />
                    </button>
                  </div>
                </div>

                {/* تایید پسورد */}
                <div className="flex flex-col items-start gap-3 text-white">
                  <label htmlFor="" className="text-2xl">
                    تایید رمز عبور
                  </label>

                  <div className="relative">
                    <input
                      value={confirmPassword}
                      onChange={(event) =>
                        setConfirmPassword(event.target.value)
                      }
                      type={`${isShownConfirm ? "text" : "password"}`}
                      className="bg-white text-secondary lg:w-80 lg:h-10 rounded-lg lg:px-3 lg:py-4 outline-none focus:bg-hover-main"
                      placeholder="رمز عبور خود را دوباره وارد کنید"
                      required
                    />

                    {/*  آیکون چشم تایید*/}
                    <button
                      className="absolute top-2 left-2 w-7 h-7 cursor-pointer"
                      onClick={(e) => {
                        e.preventDefault();
                        setIsShownConfirm(!isShownConfirm);
                      }}
                    >
                      <img
                        src={`${
                          isShownConfirm
                            ? "/icons/visibility_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                            : "/icons/visibility_off_24dp_6B47AF_FILL0_wght600_GRAD0_opsz24.svg"
                        }`}
                        className=""
                      />
                    </button>
                  </div>
                </div>

                {/* دکمه ثبت نام */}
                <button
                  onClick={() => {
                    password !== confirmPassword &&
                      toast.error(
                        "تایید رمز عبور با رمز عبور انتخاب شده مطابقت ندارد.",
                      );
                  }}
                  type="submit"
                  className="bg-hover-main text-main font-bold rounded-lg w-full
                   lg:mt-5 lg:py-2
                   cursor-pointer hover:bg-[#d3c2ea] duration-300
                  "
                >
                  ثبت نام
                </button>
              </form>
              {/*  قبلاً حساب کاربری ساخته‌اید؟ */}
              <p className="lg:text-md text-hover-main">
                قبلاً حساب کاربری ساخته‌اید؟{" "}
                <button
                  className="text-white hover:text-[#d3c2ea] cursor-pointer duration-300"
                  onClick={() => {
                    setIsLogWindowOpen(true);
                    setIsSignWindowOpen(false);
                  }}
                >
                  ورود به حساب
                </button>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
