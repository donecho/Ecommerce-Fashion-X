import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";


export default function Cart() {
  const navigate = useNavigate();
  const {
    cart,
    removeFromCart,
    increaseQty,
    decreaseQty,
    clearCart,
  } = useCart();

  const shipping = cart.length === 0 ? 0 : 10;

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const formatPrice = (num: number) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(num);

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-12 grid lg:grid-cols-3 gap-10 text-gray-800 dark:text-gray-100">
      
      {/* CART ITEMS */}
      <div className="lg:col-span-2 space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-bold">
            Shopping Cart
          </h2>

          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="text-sm text-red-500 hover:underline"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="border rounded-xl p-10 text-center dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400">
              Your cart is empty 🛒
            </p>
          </div>
        ) : (
          cart.map(item => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row gap-4 border rounded-xl p-4 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-24 h-24 object-cover rounded-lg"
              />

              <div className="flex-1">
                <h3 className="font-semibold text-lg">
                  {item.name}
                </h3>

                <p className="text-gray-500 dark:text-gray-400">
                  {formatPrice(item.price)}
                </p>

                {/* qty controls */}
                <div className="flex items-center gap-3 mt-3">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    −
                  </button>

                  <span className="font-medium">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => increaseQty(item.id)}
                    className="px-3 py-1 border rounded hover:bg-gray-100 dark:hover:bg-gray-700"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col justify-between items-end">
                <p className="font-semibold text-lg">
                  {formatPrice(item.price * item.quantity)}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 text-sm hover:underline"
                >
                  remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* SUMMARY */}
      <div className="border rounded-xl p-6 h-fit dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm">
        <h3 className="text-xl font-semibold mb-6">
          Order Summary
        </h3>

        <div className="flex justify-between mb-3">
          <span>Items</span>
          <span>{totalItems}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>

        <div className="flex justify-between mb-3">
          <span>Shipping</span>
          <span>{formatPrice(shipping)}</span>
        </div>

        <div className="flex justify-between text-lg font-semibold border-t pt-4">
          <span>Total</span>
          <span>{formatPrice(subtotal + shipping)}</span>
        </div>

        <button
          onClick={() => navigate("/checkout")}
          className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Proceed to Checkout
        </button>
      


      </div>

    </div>
  );
}
