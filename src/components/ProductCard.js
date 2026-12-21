import Button from "@/components/Button";
import LikeButton from "@/components/LikeButton";
import QuantityPicker from "@/components/QuantityPicker";

export default function ProductCard({ name, description, price, inStock, category, emoji }) {
  return (
    <div
      className={`rounded-3xl border-2 border-brand-600 bg-white p-6 shadow-md ${
        inStock ? "" : "opacity-50"
      }`}
    >
      <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-900">
        {category}
      </span>
      <h3 className="mt-3 text-lg font-semibold">
        {emoji} {name}
      </h3>
      <p className="mt-1 text-sm text-stone-600">{description}</p>
      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-brand-900">{price} บาท</span>
        {inStock ? (
          <Button>สั่งเลย</Button>
        ) : (
          <span className="text-sm text-stone-500">หมดชั่วคราว</span>
        )}
      </div>
      <LikeButton />
      <QuantityPicker />
    </div>
  );
}
