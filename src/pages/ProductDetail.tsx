import { useParams } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return <div className="p-10 text-center">Product not found</div>;
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12">
      
      {/* IMAGE */}
      <div className="rounded-2xl overflow-hidden shadow-lg">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* INFO */}
      <div>
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          {product.name}
        </h1>

        <p className="text-2xl text-indigo-600 font-semibold mb-6">
          ${product.price}
        </p>

        <p className="text-gray-600 dark:text-gray-300 mb-8">
          Premium quality product designed for comfort, durability,
          and modern lifestyle.
        </p>

        <button
          onClick={() => addToCart(product)}
          className="bg-indigo-600 text-white px-8 py-3 rounded-xl hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>

    </div>
  );
}
