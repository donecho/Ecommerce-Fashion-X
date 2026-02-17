import ProductCard from "./ProductCard";
import { products } from "../../data/products";

export default function ProductGrid() {
  return (
    <section className="py-16 px-6 max-w-7xl mx-auto">

      <div className="flex justify-between items-center mb-8">
        <h2 className="text-3xl font-bold">Featured Products</h2>

        <button className="text-sm font-medium hover:underline">
          View All
        </button>
      </div>

      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

    </section>
  );
}
