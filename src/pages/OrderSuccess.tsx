import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function OrderSuccess() {
  const { clearCart } = useCart();
  useEffect(() => {
    clearCart();
  });


  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      
      {/* success icon */}
      <div className="text-6xl mb-4">🎉</div>

      <h1 className="text-3xl font-bold mb-2 text-green-600">
        Order Placed Successfully!
      </h1>

      <p className="text-gray-500 dark:text-gray-300 mb-6">
        Thank you for your purchase.
      </p>

      <div className="flex gap-4">
        <Link
          to="/orders"
          className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:opacity-90 transition"
        >
          View Orders
        </Link>

        <Link
          to="/products"
          className="border px-6 py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
        >
          Continue Shopping
        </Link>
      </div>
    </div>
  );
}
