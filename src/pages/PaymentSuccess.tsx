import { Link } from "react-router-dom";

export default function PaymentSuccess() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <div className="text-5xl mb-4">✅</div>

      <h1 className="text-2xl font-semibold mb-2">
        Payment Successful!
      </h1>

      <p className="text-gray-500 mb-6">
        Thank you for your purchase.
      </p>

      <Link
        to="/orders"
        className="px-6 py-3 bg-black text-white rounded-xl"
      >
        View Orders
      </Link>
    </div>
  );
}
