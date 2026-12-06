import { titles } from "../data";
import Footer from "../Home/components/Footer";
import Headers from "../Titles/headers/headers";

export default function SingleCategoryPage() {
  const { idCategory } = useParams();

  return (
    <>
      <Headers />

      <section className="">
        {titles
          .filter((item) => {
            return item.id === idCategory;
          })
          .map((item) => {
            return (
              <>
                <h1 className=""></h1>
              </>
            );
          })}
      </section>

      <Footer />
    </>
  );
}
