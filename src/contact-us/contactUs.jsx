import {
  FaPhone,
  FaEnvelope,
  FaInstagram,
  FaTelegram,
  FaMapMarkerAlt,
} from "react-icons/fa";
import Headers from "../Titles/headers/headers";
import Footer from "../Home/components/Footer";
import { motion } from "framer-motion";

function ContactUs() {
  return (
    <>
      <Headers />

      <section
        dir="rtl"
        className="w-full min-h-screen 
      mt-13 lg:mt-12 
      mb-5 lg:mb-10"
      >
        <div className="mx-auto max-w-[1200px]">
          {/* Title تماس با ما  */}
          <div className="mb-12 text-center">
            <h1 className="text-2xl lg:text-4xl font-bold text-[#29243A]">
              تماس با ما
            </h1>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-[#5925B5]" />
            <p className="mt-5 text-sm lg:text-base leading-8 text-[#777383]">
              ما همیشه آماده شنیدن نظرات، پیشنهادات و پاسخگویی به سوالات شما
              هستیم.
            </p>
          </div>

          {/* کانتینر ۲ تا div */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            {/* راه های ارتباطی */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-col gap-5 rounded-3xl bg-white p-6 lg:p-10 shadow-sm"
            >
              <h2 className="mb-3 text-xl font-bold text-[#29243A]">
                راه‌های ارتباطی
              </h2>

              {/* Phone */}
              <a
                href="tel:+989123456789"
                className="flex items-center gap-4 rounded-2xl bg-[#F8F7FC] p-4 transition hover:bg-[#F0EAFB]"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#5925B5] text-white">
                  <FaPhone size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#29243A]">شماره تماس</h3>
                  <p dir="ltr" className="mt-1 text-sm text-[#777383]">
                    09123456789
                  </p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-center gap-4 rounded-2xl bg-[#F8F7FC] p-4">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#5925B5] text-white">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#29243A]">آدرس</h3>
                  <p className="mt-1 text-sm text-[#777383]">
                    شیراز، آدرس فروشگاه
                  </p>
                </div>
              </div>

              {/* Email */}
              <a
                href="mailto:info@novashop.com"
                className="flex items-center gap-4 rounded-2xl bg-[#F8F7FC] p-4 transition hover:bg-[#F0EAFB]"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#5925B5] text-white">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-[#29243A]">ایمیل</h3>
                  <p className="mt-1 text-sm text-[#777383]">
                    info@novashop.com
                  </p>
                </div>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com/novashop.shiraz"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#F8F7FC] p-4 transition hover:bg-[#F0EAFB]"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#5925B5] text-white">
                  <FaInstagram size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#29243A]">اینستاگرام</h3>
                  <p dir="ltr" className="mt-1 text-sm text-[#777383]">
                    @novashop.shiraz
                  </p>
                </div>
              </a>

              {/* Telegram */}
              <a
                href="https://t.me/novashop"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-4 rounded-2xl bg-[#F8F7FC] p-4 transition hover:bg-[#F0EAFB]"
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-[#5925B5] text-white">
                  <FaTelegram size={22} />
                </div>
                <div>
                  <h3 className="font-bold text-[#29243A]">تلگرام</h3>
                  <p dir="ltr" className="mt-1 text-sm text-[#777383]">
                    @novashop.post
                  </p>
                </div>
              </a>
            </motion.div>

            {/* فرم */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              viewport={{ once: true, amount: 0.2 }}
              className="rounded-3xl bg-white p-6 lg:p-10 shadow-sm"
            >
              <h2 className="mb-3 text-xl font-bold text-[#29243A]">
                پیام خود را ارسال کنید
              </h2>

              <p className="mb-8 text-sm leading-7 text-[#777383]">
                اگر سوال یا پیشنهادی دارید، از طریق فرم زیر با ما در ارتباط
                باشید.
              </p>

              <form className="flex flex-col gap-5">
                <div>
                  <label className="mb-2 block text-md font-medium">
                    نام و نام خانوادگی
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="نام خود را وارد کنید"
                    className="w-full rounded-xl border border-[#E9E5F2] bg-[#F8F7FC] px-4 py-3 text-md outline-none transition focus:border-[#5925B5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-md font-medium">
                    شماره تماس
                  </label>
                  <input
                    required
                    dir="rtl"
                    type="tel"
                    placeholder="شماره تماس خود را وارد کنید"
                    className="w-full rounded-xl border border-[#E9E5F2] bg-[#F8F7FC] px-4 py-3 text-md outline-none transition focus:border-[#5925B5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-md font-medium">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    placeholder="ایمیل خود را وارد کنید"
                    className="w-full rounded-xl border border-[#E9E5F2] bg-[#F8F7FC] px-4 py-3 text-md outline-none transition focus:border-[#5925B5]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-md font-medium">
                    متن پیام
                  </label>
                  <textarea
                    required
                    rows="5"
                    placeholder="پیام خود را بنویسید..."
                    className="w-full resize-none rounded-xl border border-[#E9E5F2] bg-[#F8F7FC] px-4 py-3 text-md outline-none transition focus:border-[#5925B5]"
                  />
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-xl bg-[#5925B5] py-3.5 font-bold text-white transition hover:bg-[#45208D]"
                >
                  ارسال پیام
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

export default ContactUs;
