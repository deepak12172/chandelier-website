import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cart")) || [];

    const updated = data.map(item => ({
      ...item,
      quantity: item.quantity || 1
    }));

    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  }, []);

  const updateQuantity = (index, change) => {
    const newCart = [...cart];

    newCart[index].quantity += change;

    if (newCart[index].quantity < 1) {
      newCart.splice(index, 1);
    }

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const removeItem = (index) => {
    const newCart = [...cart];
    newCart.splice(index, 1);

    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-black text-white min-h-screen p-10">

      <h1 className="text-3xl text-yellow-500 mb-8 text-center">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center">Cart is empty</p>
      ) : (
        <div className="max-w-4xl mx-auto space-y-6">

          {cart.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 p-4 rounded flex justify-between items-center"
            >
              <div>
                <h2 className="text-lg">{item.name}</h2>
                <p className="text-gray-400">₹{item.price}</p>
              </div>

              <div className="flex items-center space-x-3">
                <button
                  onClick={() => updateQuantity(index, -1)}
                  className="bg-gray-700 px-3 py-1 rounded"
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => updateQuantity(index, 1)}
                  className="bg-gray-700 px-3 py-1 rounded"
                >
                  +
                </button>
              </div>

              <div>
                ₹{item.price * item.quantity}
              </div>

              <button
                onClick={() => removeItem(index)}
                className="bg-red-500 px-3 py-1 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          {/* TOTAL */}
          <div className="text-right text-2xl mt-6">
            Total: ₹{total}
          </div>

          {/* CHECKOUT BUTTON (FULLY ADDED) */}
          <a href="/checkout">
            <button className="mt-4 w-full bg-yellow-500 text-black py-3 rounded hover:bg-yellow-400">
              Proceed to Checkout
            </button>
          </a>

        </div>
      )}

    </div>
  );
}