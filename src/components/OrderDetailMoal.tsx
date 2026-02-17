import type { Order } from "../context/OrderContext";


interface Props {
  order: Order | null;
  onClose: () => void;
}

export default function OrderDetailModal({ order, onClose }: Props) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 w-[420px] shadow-xl">
        
        <h2 className="text-2xl font-bold mb-4">Order Details</h2>

        <div className="text-sm text-gray-500 mb-4">
          Order ID: {order.id}
        </div>

        <div className="space-y-3 mb-4">
          {order.items.map(item => (
            <div key={item.id} className="flex justify-between">
              <span>
                {item.name} × {item.quantity}
              </span>
              <span>${item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="border-t pt-4 flex justify-between font-semibold">
          <span>Total</span>
          <span>${order.total}</span>
        </div>

        <button
          onClick={onClose}
          className="w-full mt-6 bg-indigo-600 text-white py-2 rounded-lg"
        >
          Close
        </button>
      </div>
    </div>
  );
}
