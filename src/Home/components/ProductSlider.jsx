import { useRef } from "react";
import Popular from "./Popular";

function ProductsSlider({ products }) {
  const sliderRef = useRef(null);

  const drag = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
  });

  function handlePointerDown(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    e.preventDefault();

    drag.current.isDragging = true;
    drag.current.startX = e.clientX;
    drag.current.scrollLeft = sliderRef.current.scrollLeft;

    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function handlePointerMove(e) {
    if (!drag.current.isDragging) return;

    const distance = e.clientX - drag.current.startX;

    sliderRef.current.scrollLeft = drag.current.scrollLeft - distance;
  }

  function handlePointerUp() {
    drag.current.isDragging = false;
  }

  return (
    <div
      ref={sliderRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onDragStart={(e) => e.preventDefault()}
      className="flex gap-5 overflow-x-auto cursor-grab active:cursor-grabbing select-none touch-pan-y"
    >
      {products.map((item) => (
        <div key={item.id} className="shrink-0 w-[280px]">
          <Popular
            brand={item.brand}
            category={item.category}
            description={item.description}
            image={item.image}
            name={item.name}
            price={item.price.toLocaleString("fa-IR")}
            rating={item.rating}
          />
        </div>
      ))}
    </div>
  );
}

export default ProductsSlider;
