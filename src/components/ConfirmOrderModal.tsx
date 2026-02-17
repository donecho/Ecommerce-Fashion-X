type Props = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  total: number;
};

export default function ConfirmOrderModal({
  open,
  onCancel,
  onConfirm,
  total,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-xl w-[90%] max-w-md">
        <h2 className="text-xl font-bold mb-4">
          Confirm Order
        </h2>

        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Are you sure you want to place this order?
        </p>

        <div className="flex justify-between font-semibold mb-6">
          <span>Total</span>
          <span>${total}</span>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onCancel}
            className="w-full border rounded-lg py-2"
          >
            Cancel
          </button>

          <button
            onClick={onConfirm}
            className="w-full bg-indigo-600 text-white rounded-lg py-2"
          >
            Yes, Place Order
          </button>
        </div>
      </div>
    </div>
  );
}
