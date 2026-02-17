import { motion } from "framer-motion";
import Container from "./Container";
import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <Container>
        <div className="grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">

          {/* TEXT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-indigo-600 font-semibold mb-3">
              New Collection 2026
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Discover Modern <br /> Fashion & Lifestyle
            </h1>

            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Explore premium products with modern design, comfort,
              and affordable prices crafted for your lifestyle.
            </p>

            <div className="flex gap-4">
              <Link
                to="/products"
                className="px-6 py-3 bg-indigo-600 text-white rounded-xl shadow hover:scale-105 transition"
              >
                Shop Now
              </Link>

              <button className="px-6 py-3 border border-gray-300 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition">
                Explore
              </button>
            </div>
          </motion.div>

          {/* IMAGE / VISUAL AREA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-3xl h-80 md:h-96 shadow-2xl" />

            {/* floating decoration */}
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-indigo-200 rounded-full blur-2xl opacity-60" />
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-purple-200 rounded-full blur-2xl opacity-60" />
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
