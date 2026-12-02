import { useEffect, useState } from "react";
import AboutUs from "./components/AboutUs";
import Classification from "./components/Classification";
import Discounted from "./components/discounted";
import Footer from "./components/Footer";
import NewArrivalCard from "./components/NewArrivalCard";
import Popular from "./components/Popular";
import Title from "./components/Titles";
import SearchedCard from "./components/SearchedCard";
import Api from "./components/api";
import axios from "axios";
import { Link, useNavigate } from "react-router";
import Headers from "../Titles/headers/headers";

export default function Home() {
  const products = [
    {
      id: 1,
      name: "آیفون ۱۶ اپل",
      price: 65000000,
      oldPrice: 72000000,
      quantity: 12,
      category: "موبایل",
      image:
        "https://www.apple.com/newsroom/images/2024/09/apple-introduces-iphone-16-and-iphone-16-plus/article/Apple-iPhone-16-hero-240909_inline.jpg.large.jpg",
      discount: 10,
      brand: "Apple",
      rating: "۴.۸ ⭐",
      description:
        "گوشی هوشمند اپل با دوربین پیشرفته، پردازنده قدرتمند و طراحی زیبا.",
    },
    {
      id: 2,
      name: "سامسونگ گلکسی S25",
      price: 58000000,
      oldPrice: 65000000,
      quantity: 8,
      category: "موبایل",
      image:
        "https://www.wirelessplace.com/cdn/shop/files/9022a705161ff42b7879d88f1fd6d0e8_dfdb9368-f7b2-4121-9f6d-eb71b84c19a1_700x700.png?v=1762962038",
      discount: 11,
      brand: "Samsung",
      rating: "۴.۷ ⭐",
      description:
        "گوشی پرچمدار سامسونگ با نمایشگر باکیفیت، عملکرد سریع و دوربین حرفه‌ای.",
    },
    {
      id: 3,
      name: "ایرپاد پرو نسل دوم",
      price: 12500000,
      oldPrice: 15000000,
      quantity: 20,
      category: "لوازم جانبی",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQnCzclvr81FfVmi-hEAzU9T-4UwGI5cnRagrb1FHRziFxSeOjJyKHKsk0&s=10",
      discount: 17,
      brand: "Apple",
      rating: "۴.۹ ⭐",
      description:
        "هدفون بی‌سیم اپل با قابلیت حذف نویز فعال و کیفیت صدای فوق‌العاده.",
    },
    {
      id: 4,
      name: "مک‌بوک ایر M3",
      price: 85000000,
      oldPrice: 95000000,
      quantity: 5,
      category: "لپ‌تاپ",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-azO2ftpM5ff9smffUAcgwuCtP2JuoHIrmFXtf3Z0Ng&s=10",
      discount: 10,
      brand: "Apple",
      rating: "۴.۹ ⭐",
      description:
        "لپ‌تاپ سبک و قدرتمند اپل مجهز به تراشه M3، مناسب برای کار و استفاده روزمره.",
    },
    {
      id: 5,
      name: "هدفون بی‌سیم WH-1000XM5",
      price: 18000000,
      oldPrice: 21000000,
      quantity: 15,
      category: "هدفون",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjm2elH1foYl04nejIxIXn3fgAaoN5IC6xgYzS1TtyVA&s=10",
      discount: 14,
      brand: "Sony",
      rating: "۴.۸ ⭐",
      description: "هدفون حرفه‌ای سونی با حذف نویز پیشرفته و کیفیت صدای شفاف.",
    },
    {
      id: 6,
      name: "اپل واچ سری ۱۰",
      price: 22000000,
      oldPrice: 25000000,
      quantity: 9,
      category: "ساعت هوشمند",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdFLPjZQ9nN_TimCVhiJ-8KtcqFkjtXq6xkf7hrEAL1Q&s=10",
      discount: 12,
      brand: "Apple",
      rating: "۴.۷ ⭐",
      description:
        "ساعت هوشمند اپل با قابلیت پایش فعالیت‌های ورزشی و امکانات کاربردی روزانه.",
    },
    {
      id: 7,
      name: "ماوس بی‌سیم MX Master 3S",
      price: 7500000,
      oldPrice: 9000000,
      quantity: 18,
      category: "ماوس",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTjKz4KwmGcDGfVYsEIX6-pJ-XytWeHtUNsPYRYq3PtWmh-bboQXgHRhNNe&s=10",
      discount: 17,
      brand: "Logitech",
      rating: "۴.۸ ⭐",
      description:
        "ماوس حرفه‌ای لاجیتک با طراحی ارگونومیک و دقت بالا، مناسب کارهای تخصصی.",
    },
    {
      id: 8,
      name: "مانیتور ۲۷ اینچ سامسونگ",
      price: 19500000,
      oldPrice: 22000000,
      quantity: 7,
      category: "مانیتور",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcShBNeNvE-I4jaQ6UzYjkylSoI7n8sOOsqOztM5H_y2Vw&s=10",
      discount: 11,
      brand: "Samsung",
      rating: "۴.۶ ⭐",
      description:
        "مانیتور ۲۷ اینچی سامسونگ با نمایش تصاویر باکیفیت، مناسب کار و سرگرمی.",
    },
    {
      id: 9,
      name: "کیبورد مکانیکال گیمینگ",
      price: 6800000,
      oldPrice: 8000000,
      quantity: 25,
      category: "کیبورد",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxbTVWH2RyHLA7q8HgvYlj3H0nr4U0CeO0Dj51v9GA2g&s=10",
      discount: 15,
      brand: "Redragon",
      rating: "۴.۵ ⭐",
      description:
        "کیبورد مکانیکال مخصوص بازی با کلیدهای بادوام و عملکرد سریع.",
    },
    {
      id: 10,
      name: "اسپیکر بلوتوثی فلیپ ۶",
      price: 6500000,
      oldPrice: 7500000,
      quantity: 14,
      category: "اسپیکر",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXeJlsnuiCeZpdSrwfI17djAlqcLv10NB6unfk5orgXg&s",
      discount: 13,
      brand: "JBL",
      rating: "۴.۷ ⭐",
      description:
        "اسپیکر بلوتوثی قابل حمل با صدای قدرتمند و طراحی مناسب برای استفاده روزانه.",
    },
    {
      id: 11,
      name: "شیائومی 14T Pro",
      price: 42000000,
      oldPrice: 46000000,
      quantity: 10,
      category: "موبایل",
      image: "https://images.unsplash.com/photo-1511709268805-4e9042af9f23",
      discount: 9,
      brand: "Xiaomi",
      rating: "۴.۶ ⭐",
      description:
        "گوشی شیائومی با پردازنده قدرتمند، نمایشگر باکیفیت و دوربین پیشرفته.",
    },
    {
      id: 12,
      name: "ایرپاد نسل سوم",
      price: 8500000,
      oldPrice: 10000000,
      quantity: 16,
      category: "لوازم جانبی",
      image: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1",
      discount: 15,
      brand: "Apple",
      rating: "۴.۷ ⭐",
      description: "هدفون بی‌سیم اپل با طراحی سبک و کیفیت صدای مناسب.",
    },
    {
      id: 13,
      name: "لپ‌تاپ ایسوس VivoBook",
      price: 52000000,
      oldPrice: 57000000,
      quantity: 6,
      category: "لپ‌تاپ",
      image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
      discount: 9,
      brand: "ASUS",
      rating: "۴.۶ ⭐",
      description:
        "لپ‌تاپ ایسوس مناسب برای کارهای روزمره، برنامه‌نویسی و امور دانشجویی.",
    },
    {
      id: 14,
      name: "هدفون Sony WH-CH720N",
      price: 9500000,
      oldPrice: 11500000,
      quantity: 13,
      category: "هدفون",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      discount: 17,
      brand: "Sony",
      rating: "۴.۷ ⭐",
      description: "هدفون بی‌سیم سونی با صدای شفاف و قابلیت حذف نویز.",
    },
    {
      id: 15,
      name: "سامسونگ گلکسی واچ ۷",
      price: 14000000,
      oldPrice: 16000000,
      quantity: 11,
      category: "ساعت هوشمند",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      discount: 12,
      brand: "Samsung",
      rating: "۴.۶ ⭐",
      description:
        "ساعت هوشمند سامسونگ با قابلیت پایش سلامتی و فعالیت‌های ورزشی.",
    },
    {
      id: 16,
      name: "ماوس Logitech G502",
      price: 6200000,
      oldPrice: 7500000,
      quantity: 19,
      category: "ماوس",
      image: "https://images.unsplash.com/photo-1527814050087-3793815479db",
      discount: 17,
      brand: "Logitech",
      rating: "۴.۸ ⭐",
      description: "ماوس گیمینگ لاجیتک با دقت بالا و طراحی ارگونومیک.",
    },
    {
      id: 17,
      name: "مانیتور LG UltraGear",
      price: 28000000,
      oldPrice: 32000000,
      quantity: 8,
      category: "مانیتور",
      image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf",
      discount: 12,
      brand: "LG",
      rating: "۴.۸ ⭐",
      description:
        "مانیتور ال‌جی با کیفیت تصویر بالا، مناسب بازی و کارهای تخصصی.",
    },
    {
      id: 18,
      name: "کیبورد مکانیکال K552",
      price: 4800000,
      oldPrice: 5500000,
      quantity: 22,
      category: "کیبورد",
      image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3",
      discount: 13,
      brand: "Redragon",
      rating: "۴.۶ ⭐",
      description: "کیبورد مکانیکال گیمینگ با کلیدهای مقاوم و نورپردازی جذاب.",
    },
    {
      id: 19,
      name: "اسپیکر JBL Charge 5",
      price: 9800000,
      oldPrice: 11500000,
      quantity: 12,
      category: "اسپیکر",
      image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
      discount: 14,
      brand: "JBL",
      rating: "۴.۸ ⭐",
      description: "اسپیکر بلوتوثی قابل حمل با صدای قدرتمند و باتری بادوام.",
    },
    {
      id: 20,
      name: "آیفون ۱۵ پرو",
      price: 59000000,
      oldPrice: 64000000,
      quantity: 7,
      category: "موبایل",
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd",
      discount: 8,
      brand: "Apple",
      rating: "۴.۸ ⭐",
      description: "گوشی اپل با دوربین حرفه‌ای، طراحی جذاب و عملکرد سریع.",
    },
  ];

  const titles = [
    {
      id: 1,
      category: "موبایل",
      image: "/images/01-galaxy-s25-ultra.png",
    },

    {
      id: 3,
      category: "اکسسوری",
      image: "/images/06-airpods-pro-2.png",
    },
    {
      id: 4,
      category: "لپ تاپ",
      image: "/images/02-macbook-air-m4.png",
    },
    {
      id: 5,
      category: "هدفون",
      image: "/images/03-sony-wh1000xm5.png",
    },
    {
      id: 6,
      category: "اسمارت واچ",
      image: "/images/04-apple-watch-series-10.png",
    },
    {
      id: 7,
      category: "موس",
      image: "/images/05-logitech-mx-master-3s.png",
    },
    {
      id: 9,
      category: "کیبورد",
      image: "/images/07-logitech-g-pro-x.png",
    },
    {
      id: 10,
      category: "اسپیکر",
      image: "/images/08-jbl-charge-5.png",
    },
  ];

  const navigate = useNavigate();

  return (
    <>
      <Api />
      {/* هدر */}
      <Headers />

      <main>
        {/* بنر */}
        <div className="mt-22" id="classification">
          <img
            className="w-full rounded-2xl"
            src="/images/baner.png"
            alt="بنر تبلیغاتی"
          />
        </div>

        {/* بج ها */}

        <section className="flex flex-row items-center justify-between gap-4 px-10 sm:px-15 md:px-16 lg:px-40 pt-2 sm:pt-4 md:pt-4">
          <img
            src="public/images/safe payment.png"
            alt=""
            className="w-[8%] sm:w-[8%] md:w-[8%] lg:w-[8%]"
          />
          <img
            src="public/images/trust.png"
            alt=""
            className="w-[8%] sm:w-[8%] md:w-[8%] lg:w-[8%]"
          />
          <img
            src="public/images/fast delivery.png"
            alt=""
            className="w-[8%] sm:w-[8%] md:w-[8%] lg:w-[8%]"
          />
        </section>

        {/* دسته بندی ها */}

        <div className=" flex flex-col lg:gap-10 py-2 px-1 md:p-3 md:p-5 mx-3 md:mx-10 my-4 md:my-8 border-2 border-gray-400 rounded-3xl">
          <Title
            img={"/icons/menu_28dp_5427A8_FILL0_wght400_GRAD0_opsz24.svg"}
            w={20}
            title={"دسته بندی ها"}
          />

          <div
            className="flex flex-row flex-wrap gap-3 md:gap-10"
            id="populars"
          >
            {titles.map((item) => {
              return <Classification title={item.category} img={item.image} />;
            })}
          </div>
        </div>

        {/* پرفروش ترین ها */}

        <div className=" bg-main flex flex-col lg:gap-10 px-1 py-2 md:p-5 mx-3 md:mx-10 mt-5 lg:my-15 border-2 border-gray-400 rounded-3xl">
          <div className=" border-b-2 border-white/20 pb-2 md:pb-3 w-full mb-3">
            <h3
              className={`text-sm sm:text-xl md:text-2xl px-2 pb-0 font-bold text-white flex flex-row items-center gap-2`}
            >
              پرفروش ترین ها
              <img
                src="/icons/local_fire_department_28dp_FFFFFF_FILL0_wght500_GRAD0_opsz24.svg"
                alt=""
                className={`w-4 sm:w-6 md:w-8 lg:w-9`}
              />
            </h3>
          </div>

          <div className="flex flex-row md:gap-5 overflow-x-auto scrollbar-thin gap-0">
            {products.map((item) => {
              return (
                <Popular
                  id={item.id}
                  key={item.id}
                  brand={item.brand}
                  category={item.category}
                  description={item.description}
                  image={item.image}
                  name={item.name}
                  price={item.price.toLocaleString("fa-IR")}
                  rating={item.rating}
                />
              );
            })}
          </div>
        </div>

        {/* پیشنهاد ویژه */}

        <div
          className="flex flex-col  lg:gap-10 px-1 py-2 md:p-5 mx-3 md:mx-10 mt-5 lg:my-15 border-2 border-gray-400 rounded-3xl"
          id="discounted"
        >
          <Title
            img={"/icons/sell_28dp_5427A8_FILL0_wght400_GRAD0_opsz24.svg"}
            w={20}
            title={"پیشنهاد ویژه"}
          />

          <div className=" flex flex-row gap-1 overflow-x-auto flex md:gap-5 overflow-x-auto">
            {products
              .filter((item) => item.discount > 12)
              .map((item) => {
                return (
                  <Discounted
                    id={item.id}
                    key={item.id}
                    brand={item.brand}
                    category={item.category}
                    description={item.description}
                    image={item.image}
                    name={item.name}
                    price={item.price.toLocaleString("fa-IR")}
                    oldPrice={item.oldPrice.toLocaleString("fa-IR")}
                    rating={item.rating}
                    discount={item.discount}
                  />
                );
              })}
          </div>
        </div>

        {/* محصولات جدید */}

        <div
          id="newArrivals"
          className="bg-main flex flex-col lg:gap-10 px-1 py-2 md:p-5 mx-3 md:mx-10 mt-5 lg:my-15 border-2 border-gray-400 rounded-3xl"
        >
          <div className=" border-b-2 border-white/20 pb-2 w-full mb-3">
            <h3
              className={`text-sm sm:text-xl md:text-2xl px-2 font-bold text-white flex flex-row items-center gap-2`}
            >
              محصولات جدید
              <img
                src="/icons/rocket_launch_28dp_FFF_FILL0_wght500_GRAD0_opsz24.svg"
                alt=""
                className={`w-4 sm:w-6 md:w-8 lg:w-9`}
              />
            </h3>
          </div>
          <div className="flex flex-row gap-0 md:gap-5 overflow-x-auto ">
            {products
              .filter((item) => item.quantity > 12)
              .map((item) => {
                return (
                  <NewArrivalCard
                    key={item.id}
                    id={item.id}
                    brand={item.brand}
                    category={item.category}
                    description={item.description}
                    image={item.image}
                    name={item.name}
                    price={item.price.toLocaleString("fa-IR")}
                    oldPrice={item.oldPrice.toLocaleString("fa-IR")}
                    rating={item.rating}
                    quantity={item.quantity}
                  />
                );
              })}
          </div>
        </div>

        {/* درباره ما */}

        <div id="about-us" className="">
          {" "}
          <AboutUs />
        </div>
      </main>

      {/* فوتر */}

      <Footer id="footer" />
    </>
  );
}
