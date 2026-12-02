function Footer() {
  return (
    <footer
      id="footer"
      dir="rtl"
      className="w-full border-t border-[#E9E5F2] bg-[#F8F7FC] px-[6%] pt-5 lg:pt-16 pb-6 text-[#29243A]"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-2 pb-5 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr] lg:gap-12">
        {/* Brand */}
        <div className="flex flex-col">
          <h2
            dir="ltr"
            className="mb-4 w-fit text-lg lg:text-3xl font-bold text-[#5925B5]"
          >
            Nova<span className="text-[#29243A]">Shop</span>
          </h2>

          <p className="max-w-[300px] text-sm leading-8 text-[#777383]">
            تجربه‌ای متفاوت از خرید آنلاین؛ انتخابی هوشمندانه، خریدی آسان و
            مطمئن.
          </p>

          <div className="mt-6 flex gap-3 lg:gap-5 flex-col text-right">
            <a
              dir="ltr"
              href="#"
              className="text-sm text-[#5925B5] transition hover:text-[#29243A]"
            >
              INSTAGRAM: @novashop.shiraz
            </a>
            <a
              dir="ltr"
              href="#"
              className="text-sm text-[#5925B5] transition hover:text-[#29243A]"
            >
              TELEGRAM: @novashop.post
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="flex flex-col items-start gap-4">
          <h3 className="mb-1 text-base font-bold">دسترسی سریع</h3>

          <a
            href="/"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            صفحه اصلی
          </a>
          <a
            href="#products"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            همه محصولات
          </a>
          <a
            href="#populars"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            پرفروش‌ترین‌ها
          </a>
          <a
            href="#newArrivals"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            محصولات جدید
          </a>
          <a
            href="#discounted"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            تخفیف‌ها
          </a>
        </div>

        {/* Customer Services */}
        <div className="flex flex-col items-start gap-4">
          <h3 className="mb-1 text-base font-bold">خدمات مشتریان</h3>

          <a
            href="#about-us"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            درباره ما
          </a>
          <a
            href="#footer"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            تماس با ما
          </a>
          <a
            href="#faq"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            سوالات متداول
          </a>
          <a
            href="#shipping"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            شرایط ارسال
          </a>
          <a
            href="#returns"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            قوانین بازگشت کالا
          </a>
        </div>

        {/* Contact */}
        <div className="flex flex-col items-start gap-2 lg:gap-4">
          <h3 className="mb-1 text-base font-bold">ارتباط با ما</h3>

          <p className="text-sm leading-7 text-[#777383]">
            پاسخگوی سوالات و پیشنهادات شما هستیم.
          </p>

          <a
            href="tel:+989000000000"
            className="text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            تلفن: ۰۹۱۲۳۴۵۶۷۸۹
          </a>

          <a
            href="mailto:info@novashop.com"
            className="break-all text-sm text-[#777383] transition hover:text-[#5925B5]"
          >
            ایمیل: info@novashop.com
          </a>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-1 lg:gap-3 border-t border-[#E9E5F2] py-2 lg:py-6 text-center text-xs leading-6 text-[#777383] sm:flex-row">
        <p>© تمامی حقوق این وب‌سایت متعلق به NovaShop است.</p>

        <span dir="ltr">Designed with care by NovaShop</span>
      </div>
    </footer>
  );
}

export default Footer;
