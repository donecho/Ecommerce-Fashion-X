import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";
import { useOrders } from "../context/OrderContext"; // if exists



export default function Profile() {
  const { user } = useAuth();
  const { wishlist } = useWishlist();
  const { orders } = useOrders(); // if you created orders context

  if (!user) return <Navigate to="/login" replace />;

  if (!user) {
    return (
      
      <div className="text-center mt-20">
        <h2 className="text-xl font-semibold">Please login first</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 px-6">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow p-8">

        {/* Avatar */}
        <div className="flex items-center gap-6">
          <div className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1 className="text-2xl font-bold">{user.name}</h1>
            <p className="text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 grid sm:grid-cols-2 gap-6">

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Orders</p>
            <p className="text-2xl font-semibold">
              {orders?.length ?? 0}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Wishlist Items</p>
            <p className="text-2xl font-semibold">
              {wishlist.length}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Member Since</p>
            <p className="text-2xl font-semibold">
              {new Date().getFullYear()}
            </p>
          </div>

          <div className="bg-gray-50 dark:bg-gray-800 p-4 rounded-xl">
            <p className="text-sm text-gray-500">Status</p>
            <p className="text-2xl font-semibold text-green-600">
              Active
            </p>
          </div>

        </div>

      </div>
    </div>
  );
}
