import { titles } from "../data";
import Classification from "../Home/components/Classification";
import Footer from "../Home/components/Footer";
import Headers from "./headers/headers";

export default function TitlesPage() {
  return (
    <>
      <Headers />

      <div
        className="
  flex flex-row flex-wrap
  justify-center items-center
  gap-3 sm:gap-4 md:gap-5 lg:gap-6 xl:gap-8
  px-20 sm:px-5 md:px-8 lg:px-10
  mt-20 sm:mt-28 md:mt-32 lg:mt-36
  mb-10 sm:mb-14 md:mb-16 lg:mb-20
"
      >
        {titles.map((item) => {
          return (
            <Classification
              key={item.category}
              img={item.image}
              title={item.category}
            />
          );
        })}
      </div>
      <Footer />
    </>
  );
}
