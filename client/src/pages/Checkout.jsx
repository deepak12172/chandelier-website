import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
      alert("Cart is empty");
      return;
    }

    const order = {
      ...form,
      items: cart,
      date: new Date().toLocaleString()
    };

    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    localStorage.removeItem("cart");

    alert("Order placed successfully!");

    navigate("/");
  };

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">

      <div className="bg-zinc-900 p-8 rounded w-96">
        <h2 className="text-2xl text-yellow-500 mb-4 text-center">
          Checkout
        </h2>

        <input
          name="name"
          placeholder="Full Name"
          onChange={handleChange}
          className="w-full p-2 mb-3 bg-black border border-gray-700"
        />

        <input
          name="address"
          placeholder="Address"
          onChange={handleChange}
          className="w-full p-2 mb-3 bg-black border border-gray-700"
        />

        <input
          name="phone"
          placeholder="Phone Number"
          onChange={handleChange}
          className="w-full p-2 mb-4 bg-black border border-gray-700"
        />

        <button
          onClick={placeOrder}
          className="w-full bg-yellow-500 text-black py-2 rounded hover:bg-yellow-400"
        >
          Place Order
        </button>
      </div>

    </div>
  );
}