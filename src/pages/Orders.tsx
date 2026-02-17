import { useOrders } from "../context/OrderContext";

export default function Orders() {
  const { orders } = useOrders();

  if (!orders || orders.length === 0) {
    return (
      <div className="p-10 text-center text-gray-500">
        No orders yet.
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold mb-8">Order History</h2>

      {orders.map(order => (
        <div
          key={order.id}
          className="border rounded-xl p-6 mb-6 dark:border-gray-700 shadow-sm"
        >
          {/* HEADER */}
          <div className="flex justify-between mb-4">
            <span className="font-semibold">
              Order ID: {order.id}
            </span>
            <span className="text-sm text-gray-500">
              {order.date}
            </span>
          </div>

          {/* ITEMS */}
          {order.items?.length ? (
            order.items.map(item => (
              <div
                key={item.id}
                className="flex justify-between text-sm mb-1"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  ${item.price * item.quantity}
                </span>
              </div>
            ))
          ) : (
            <p className="text-sm text-red-500">
              Items not available
            </p>
          )}

          {/* STATUS STEPS */}
          <div className="flex items-center gap-2 text-xs my-4">
            {["Processing", "Shipped", "Delivered"].map(step => (
              <span
                key={step}
                className={`px-2 py-1 rounded-full border transition ${
                  order.status === step
                    ? "bg-green-500 text-white border-green-500"
                    : "border-gray-400 text-gray-500"
                }`}
              >
                {step}
              </span>
            ))}
          </div>

          {/* TOTAL */}
          <div className="border-t mt-4 pt-3 font-semibold flex justify-between">
            <span>Total</span>
            <span>${order.total ?? 0}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
