import { titles } from "../data";
import Classification from "../Home/components/Classification";
import Footer from "../Home/components/Footer";
import Headers from "./headers/headers";

export default function TitlesPage() {
  return (
    <>
      <Headers />

      <div className="flex flex-row gap-10 flex-wrap items-center px-10 mt-45 mb-20">
        {titles.map((item) => {
          return <Classification img={item.image} title={item.category} />;
        })}
      </div>
      <Footer />
    </>
  );
}
