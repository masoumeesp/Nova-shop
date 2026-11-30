export default function SingleImage({ productInfo }) {
  return (
    <div className="w-full lg:w-[25%] lg:grow border border-main/20 rounded-[28px] bg-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] p-5 lg:p-7 flex items-center justify-center hover:shadow-[0_12px_30px_rgba(120,80,200,0.12)] hover:border-main/40 transition-all duration-500 group overflow-hidden">
      <img
        src={productInfo.images?.[0] || productInfo.images?.[1]}
        alt={productInfo.title}
        className="w-full max-h-[420px] object-contain group-hover:scale-125 transition-transform duration-700"
      />
    </div>
  );
}
