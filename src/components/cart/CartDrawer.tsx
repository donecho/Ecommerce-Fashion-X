import { useEffect } from "react";
import { useCart } from "../../context/CartContext";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Link } from "react-router-dom";

export default function CartDrawer() {
  const { cart, isOpen, closeCart, increaseQty, decreaseQty, removeFromCart } =
    useCart();

  // ✅ close on ESC key
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };

    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [closeCart]);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
          />

          {/* DRAWER */}
          <motion.div
            className="fixed top-0 right-0 h-full w-[380px] max-w-full bg-white dark:bg-gray-900 z-50 shadow-2xl flex flex-col"
            initial={{ x: 400 }}
            animate={{ x: 0 }}
            exit={{ x: 400 }}
            transition={{ type: "spring", stiffness: 260, damping: 30 }}
          >
            {/* HEADER */}
            <div className="flex items-center justify-between p-5 border-b dark:border-gray-700">
              <h2 className="text-lg font-semibold">Your Cart</h2>
              <button onClick={closeCart}>
                <X />
              </button>
            </div>

            {/* CART ITEMS */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <p className="text-gray-500 text-center mt-10">
                  Cart is empty 🛒
                </p>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <img
                      src={item.image}
                      className="w-16 h-16 rounded object-cover"
                    />

                    <div className="flex-1">
                      <h4 className="font-medium">{item.name}</h4>
                      <p className="text-sm text-gray-500">${item.price}</p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => decreaseQty(item.id)}
                          className="px-2 border rounded"
                        >
                          -
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() => increaseQty(item.id)}
                          className="px-2 border rounded"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-red-500 text-sm"
                    >
                      remove
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* FOOTER */}
            <div className="p-5 border-t dark:border-gray-700 space-y-4">
              <div className="flex justify-between font-semibold">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <Link
                to="/cart"
                onClick={closeCart}
                className="block text-center border py-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition"
              >
                View Cart
              </Link>

              <Link
                to="/checkout"
                onClick={closeCart}
                className="block text-center bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700 transition"
              >
                Checkout
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
