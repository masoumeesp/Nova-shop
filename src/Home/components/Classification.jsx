import { Link } from "react-router";
import { motion } from "framer-motion";

// خارج از کامپوننت برای جلوگیری از ساخت مجدد در هر Render
const MotionLink = motion(Link);

const cardVariants = {
  hidden: {
    opacity: 0,
    x: 25,
  },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.4,
      ease: "easeOut",
    },
  },
};

function Classification({ title, img, id }) {
  return (
    <MotionLink
      variants={cardVariants}
      to={`/category/${title}`}
      className="
        flex flex-col gap-1 items-center
        w-30 sm:w-40 md:w-45
        lg:w-50 xl:w-50
        grow max-w-[47%]
        h-26 sm:h-32 md:h-36 lg:h-40
        p-3 sm:p-4 md:p-5
        duration-300 cursor-pointer
        hover:-translate-y-1.5
      "
    >
      <img
        src={img}
        alt={title}
        className="w-16 object-cover lg:w-20 max-h-full rounded-full"
      />

      <h3
        className="
          text-main font-[500] text-center
          text-xl sm:text-lg md:text-xl lg:text-lg xl:text-lg
          mr-2 sm:mr-3
          break-words
        "
      >
        {title}
      </h3>
    </MotionLink>
  );
}

export default Classification;
