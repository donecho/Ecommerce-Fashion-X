import { ShoppingCart } from "lucide-react";
import { useCart } from "../../context/CartContext";

export default function CartIcon() {
  const { cart, openCart } = useCart();

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <button
      onClick={openCart}
      className="relative cursor-pointer hover:scale-110 transition"
      aria-label="Open Cart"
    >
      <ShoppingCart size={24} />

      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-indigo-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalItems}
        </span>
      )}
    </button>
  );
}
