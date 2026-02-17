import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useOrders } from "../context/OrderContext";
import ConfirmOrderModal from "../components/ConfirmOrderModal";

export default function Checkout() {
  const { cart, clearCart } = useCart();
  const { addOrder } = useOrders();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
  });

  // shipping
  const shipping = cart.length === 0 ? 0 : 10;

  // subtotal
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const total = subtotal + shipping;


  // submit billing form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.address) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);
    setShowConfirm(true);
  };

  // confirm order
  const confirmOrder = () => {

    addOrder(cart, form, total);
    clearCart();
     navigate("/order-success");
    setLoading(false);
 
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-12">

      {/* BILLING FORM */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow"
      >
        <h2 className="text-2xl font-bold">Billing Details</h2>

        <input
          placeholder="Full Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full border rounded-lg p-3 dark:bg-gray-800"
        />

        <input
          placeholder="Email Address"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full border rounded-lg p-3 dark:bg-gray-800"
        />

        <input
          placeholder="Address"
          required
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full border rounded-lg p-3 dark:bg-gray-800"
        />

        <button
          type="submit"
          disabled={loading || cart.length === 0}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl hover:bg-indigo-700 transition disabled:opacity-50"
        >
          {loading ? "Processing..." : "Place Order"}
        </button>
      </form>

      {/* ORDER SUMMARY */}
      <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow h-fit">
        <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

        {cart.map(item => (
          <div key={item.id} className="flex justify-between mb-2">
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>${item.price * item.quantity}</span>
          </div>
        ))}

        <div className="border-t pt-4 mt-4 space-y-2">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>${subtotal}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span>${shipping}</span>
          </div>

          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>
      </div>

      {/* CONFIRM MODAL */}
      <ConfirmOrderModal
        open={showConfirm}
        total={total}
        onCancel={() => {
          setShowConfirm(false);
          setLoading(false);
        }}
        onConfirm={confirmOrder}
      />
    </div>
    
  );
}
