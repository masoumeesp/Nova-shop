import { products } from "../data";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";
import DiscountedCard from "./discountedCard";

export default function DiscountedProductesPage() {
  return (
    <>
      <Headers />

      <div className="flex flex-row flex-wrap p-10 gap-3 mt-20">
        {products
          .filter((item) => item.discount > 12)
          .map((item) => {
            return (
              <DiscountedCard
                id={item.id}
                key={item.id}
                brand={item.brand}
                category={item.category}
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

      <Footer />
    </>
  );
}
