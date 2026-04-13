import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://127.0.0.1:5000/api/auth/login", form);

      localStorage.setItem("token", res.data.token);

      alert("Login Successful");
      navigate("/");
    } catch (err) {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">

      <div className="bg-zinc-900 p-8 rounded-xl w-96 shadow-lg">

        {/* TITLE */}
        <h2 className="text-2xl text-yellow-500 text-center mb-6">
          Login to Your Account
        </h2>

        {/* EMAIL */}
        <input
          name="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 bg-black border border-gray-700 rounded focus:outline-none"
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-4 bg-black border border-gray-700 rounded focus:outline-none"
        />

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          className="w-full bg-yellow-500 text-black py-3 rounded hover:bg-yellow-400 transition"
        >
          Login
        </button>

        {/* DIVIDER */}
        <div className="text-center text-gray-500 my-4">
          OR
        </div>

        {/* REGISTER BUTTON */}
        <Link to="/register">
          <button className="w-full border border-yellow-500 text-yellow-500 py-3 rounded hover:bg-yellow-500 hover:text-black transition">
            Create New Account
          </button>
        </Link>

      </div>

    </div>
  );
}