import { Link } from "react-router-dom";
import type { Product } from "../../data/products";
import { useCart } from "../../context/CartContext";
import Rating from "./Rating";
import { useWishlist } from "../../context/WishlistContext";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) 
{
   const { wishlist, toggleWishlist } = useWishlist();

  const isSaved = wishlist.some((p) => p.id === product.id);  const { addToCart } = useCart();
  


  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-2xl transition overflow-hidden">
      
      {/* clickable image */}
      <Link to={`/product/${product.id}`}>
        <div className="overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-110 transition duration-500"
          />
        </div>
      </Link>

      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
          {product.name}
        </h3>
        <Rating rating={product.rating} count={product.reviews} />
        


        <p className="text-gray-500 text-lg font-medium">
        ${product.price}
        </p>
        {/*  Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product)}
          className="text-2xl mt-2"
        >
          {isSaved ? "❤️" : "🤍"}
        </button>

        <button
          onClick={() => addToCart(product)}
          className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
