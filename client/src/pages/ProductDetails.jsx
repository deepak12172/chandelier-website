import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { resolveImagePath } from "../utils/image";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/api/products")
      .then(res => {
        const found = res.data.find(p => p._id === id);
        setProduct(found);
      })
      .catch(err => console.log(err));
  }, [id]);

  const addToCart = () => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existing = cart.find(item => item._id === product._id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  localStorage.setItem("cart", JSON.stringify(cart));

  alert("Added to cart");
};

  if (!product) {
    return <div className="text-white text-center mt-20">Loading...</div>;
  }

  return (
    <div className="bg-black text-white min-h-screen p-10">

      <h1 className="text-3xl text-yellow-500 mb-6 text-center">
        {product.name}
      </h1>

      <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-10">

        <img
          src={resolveImagePath(product.image)}
          alt={product.name}
          className="w-full h-96 object-cover rounded"
        />

        <div>
          <h2 className="text-2xl mb-4">{product.name}</h2>
          <p className="text-gray-400 mb-4">₹{product.price}</p>
          <p className="mb-6">{product.description}</p>

          <button
            onClick={addToCart}
            className="bg-yellow-500 text-black px-6 py-3 rounded hover:bg-yellow-400"
          >
            Add to Cart
          </button>
        </div>

      </div>

    </div>
  );
}
