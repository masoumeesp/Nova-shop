import { useNavigate } from "react-router";
import Headers from "../../Titles/headers/headers";

function AboutUs() {
  const navigate = useNavigate();
  return (
    <>
      <section dir="rtl" className="w-full px-13 py-10 bg-white">
        <div className="max-w-7xl  grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-main rounded-2xl"></div>

            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4SHuAiM1lqjKgwNvomiBK5IrpOCfsewdJjsXb4rZtiw&s=10"
              alt="تیم کاری NovaShop"
              className="relative w-full h-[350px] md:h-[450px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute bottom-5 right-5 bg-white rounded-xl px-5 py-3 shadow-lg">
              <p className="text-secondary font-bold text-lg">NovaShop</p>
              <p className="text-gray-500 text-sm">خریدی هوشمندانه و آسان</p>
            </div>
          </div>

          {/* Content */}
          <div className="flex flex-col gap-6">
            <span className="text-main font-bold text-lg">
              درباره فروشگاه ما
            </span>

            <h2 className="text-3xl md:text-4xl font-extrabold text-secondary leading-relaxed">
              تجربه‌ای متفاوت از
              <span className="text-main"> خرید آنلاین</span>
            </h2>

            <p className="text-gray-600 leading-9 text-justify text-base md:text-lg">
              ما در <span className="text-main font-bold">NovaShop</span> تلاش
              می‌کنیم تجربه‌ای آسان، سریع و لذت‌بخش از خرید آنلاین برای شما
              فراهم کنیم. مجموعه‌ای از محصولات دیجیتال و لوازم جانبی را گردآوری
              کرده‌ایم تا بتوانید با اطمینان، محصول موردنظر خود را انتخاب کنید.
            </p>

            <p className="text-gray-600 leading-9 text-justify">
              هدف ما ارائه محصولات باکیفیت، قیمت مناسب و تجربه خریدی رضایت‌بخش
              برای تمام مشتریان است.
            </p>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 mt-3">
              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <h3 className="text-main font-extrabold text-xl">کیفیت</h3>
                <p className="text-gray-500 text-sm mt-2">محصولات منتخب</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <h3 className="text-main font-extrabold text-xl">سرعت</h3>
                <p className="text-gray-500 text-sm mt-2">خرید آسان</p>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 text-center">
                <h3 className="text-main font-extrabold text-xl">اعتماد</h3>
                <p className="text-gray-500 text-sm mt-2">رضایت مشتری</p>
              </div>
            </div>

            <a
              onClick={() => {
                navigate("/products");
              }}
              className="cursor-pointer bg-secondary text-white w-fit px-8 py-3 rounded-xl hover:bg-main duration-300 mt-3"
            >
              مشاهده محصولات
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

export default AboutUs;
