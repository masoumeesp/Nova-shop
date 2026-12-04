import { useNavigate } from "react-router";
import { motion } from "framer-motion";

function AboutUs() {
  const navigate = useNavigate();
  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true, amount: 0.2 }}
        dir="rtl"
        className="w-full px-4 sm:px-6 md:px-8 lg:px-13 py-6 sm:py-8 lg:py-10 rounded-2xl mt-10 bg-white"
      >
        <div className="w-full max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
          {/* Image */}
          <div className="relative w-full">
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-20 h-20 sm:w-28 sm:h-28 lg:w-32 lg:h-32 bg-main rounded-2xl"></div>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4SHuAiM1lqjKgwNvomiBK5IrpOCfsewdJjsXb4rZtiw&s=10"
              alt="تیم کاری NovaShop"
              className="relative w-full h-[180px] sm:h-[240px] md:h-[300px] lg:h-[450px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 bg-white rounded-xl px-3 py-2 sm:px-5 sm:py-3 shadow-lg">
              <p className="text-secondary font-bold text-sm sm:text-base lg:text-lg">
                NovaShop
              </p>
              <p className="text-gray-500 text-[10px] sm:text-xs lg:text-sm">
                خریدی هوشمندانه و آسان
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-3 sm:gap-5 lg:gap-6">
            <span className="text-main font-bold text-sm sm:text-base lg:text-lg">
              درباره فروشگاه ما
            </span>

            <h2 className="text-lg sm:text-2xl lg:text-4xl font-extrabold text-secondary leading-relaxed">
              تجربه‌ای متفاوت از
              <span className="text-main"> خرید آنلاین</span>
            </h2>

            <p className="text-gray-600 leading-7 sm:leading-8 lg:leading-9 text-justify text-xs sm:text-sm lg:text-lg">
              ما در <span className="text-main font-bold">NovaShop</span> تلاش
              می‌کنیم تجربه‌ای آسان، سریع و لذت‌بخش از خرید آنلاین برای شما
              فراهم کنیم. مجموعه‌ای از محصولات دیجیتال و لوازم جانبی را گردآوری
              کرده‌ایم تا بتوانید با اطمینان، محصول موردنظر خود را انتخاب کنید.
            </p>

            <p className="text-gray-600 leading-7 sm:leading-8 lg:leading-9 text-justify text-xs sm:text-sm lg:text-base">
              هدف ما ارائه محصولات باکیفیت، قیمت مناسب و تجربه خریدی رضایت‌بخش
              برای تمام مشتریان است.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-2 sm:gap-3 mt-2 sm:mt-3">
              <div className="bg-gray-50 rounded-xl p-1.5 sm:p-2 lg:p-4 text-center">
                <h3 className="text-main font-extrabold text-xs sm:text-sm lg:text-xl">
                  کیفیت
                </h3>
                <p className="text-gray-500 text-[9px] sm:text-[10px] lg:text-sm mt-1 sm:mt-2">
                  محصولات منتخب
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-1.5 sm:p-2 lg:p-4 text-center">
                <h3 className="text-main font-extrabold text-xs sm:text-sm lg:text-xl">
                  سرعت
                </h3>
                <p className="text-gray-500 text-[9px] sm:text-[10px] lg:text-sm mt-1 sm:mt-2">
                  خرید آسان
                </p>
              </div>

              <div className="bg-gray-50 rounded-xl p-1.5 sm:p-2 lg:p-4 text-center">
                <h3 className="text-main font-extrabold text-xs sm:text-sm lg:text-xl">
                  اعتماد
                </h3>
                <p className="text-gray-500 text-[9px] sm:text-[10px] lg:text-sm mt-1 sm:mt-2">
                  رضایت مشتری
                </p>
              </div>
            </div>

            <a
              onClick={() => {
                navigate("/products");
              }}
              className="cursor-pointer bg-secondary text-white w-fit px-5 sm:px-8 py-2.5 sm:py-3 rounded-xl hover:bg-main duration-300 mt-2 sm:mt-3 text-xs sm:text-sm lg:text-base"
            >
              مشاهده محصولات
            </a>
          </div>
        </div>
      </motion.div>
    </>
  );
}

export default AboutUs;
