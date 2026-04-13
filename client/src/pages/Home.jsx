import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { resolveImagePath } from "../utils/image";

const categories = [
  { name: "Chandeliers", image: "/images/chandelier1.jpg" },
  { name: "Wall Lights", image: "/images/wall1.jpg" },
  { name: "LED Lights", image: "/images/led1.jpg" },
];

export default function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div className="bg-black text-white overflow-x-hidden">

      {/* NAVBAR */}
      <motion.nav 
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        className="flex justify-between items-center px-12 py-5 fixed w-full bg-black/70 backdrop-blur-md z-50"
      >
        <h1 className="text-yellow-500 text-2xl font-bold">
          VENKATRAMANA ENTERPRISES
        </h1>

        <div className="space-x-8">
          <Link to="/">Home</Link>
          <Link to="/cart">Cart</Link>
          <Link to="/login">Login</Link>
        </div>
      </motion.nav>

      {/* HERO */}
      <div className="relative h-[700px] flex items-center justify-center text-center">

        <img
          src="/images/hero-banner.svg"
          alt="Luxury lighting display"
          className="absolute w-full h-full object-cover"
        />

        <div className="absolute w-full h-full bg-gradient-to-b from-black/80 to-black"></div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="relative z-10 px-6"
        >
          <h1 className="text-6xl font-bold mb-4">
            Luxury Lighting Redefined
          </h1>

          <h2 className="text-5xl text-yellow-500 mb-6">
            Transform Your Space
          </h2>

          <button className="bg-yellow-500 text-black px-8 py-3 rounded hover:scale-105 transition">
            Shop Now
          </button>
        </motion.div>
      </div>

      {/* CATEGORY SECTION */}
      <div className="px-12 py-20 grid md:grid-cols-3 gap-8">

        {categories.map((cat, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative rounded overflow-hidden"
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="h-72 w-full object-cover"
            />

            <div className="absolute inset-0 bg-black/50"></div>

            <h3 className="absolute bottom-5 left-5 text-2xl">
              {cat.name}
            </h3>
          </motion.div>
        ))}

      </div>

      {/* PRODUCTS */}
      <div className="px-12 pb-20">

        <h2 className="text-4xl text-yellow-500 text-center mb-10">
          Featured Collection
        </h2>

        <div className="grid md:grid-cols-4 gap-6">

          {products.slice(0, 8).map((p) => (
            <motion.div
              key={p._id}
              whileHover={{ scale: 1.05 }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-900 rounded overflow-hidden"
            >
              <img
                src={resolveImagePath(p.image)}
                alt={p.name}
                className="h-52 w-full object-cover"
              />

              <div className="p-4">
                <h3>{p.name}</h3>
                <p className="text-gray-400">₹{p.price}</p>

                <Link to={`/product/${p._id}`}>
                  <button className="mt-3 w-full bg-yellow-500 py-2 text-black rounded hover:bg-yellow-400">
                    View
                  </button>
                </Link>
              </div>
            </motion.div>
          ))}

        </div>
      </div>

      {/* PROMO */}
      <motion.div
        initial={{ scale: 0.9 }}
        whileInView={{ scale: 1 }}
        className="bg-yellow-500 text-black text-center py-12"
      >
        <h2 className="text-3xl font-bold">
          30% OFF ON PREMIUM COLLECTION
        </h2>
      </motion.div>

      {/* FOOTER */}
      <div className="bg-zinc-900 text-center py-6 text-gray-400">
        © 2026 VENKATRAMANA ENTERPRISES
      </div>

    </div>
  );
}
