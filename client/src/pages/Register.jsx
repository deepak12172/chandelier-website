import { useState } from "react";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registered Successfully");
    } catch (err) {
  console.log(err.response?.data || err);
  alert("Error registering");
}
  };

  return (
    <div className="bg-black text-white min-h-screen flex items-center justify-center">
      <div className="bg-zinc-900 p-8 rounded w-80">
        <h2 className="text-2xl mb-4 text-yellow-500">Register</h2>

        <input name="name" placeholder="Name" onChange={handleChange}
          className="w-full p-2 mb-3 bg-black border border-gray-700"/>

        <input name="email" placeholder="Email" onChange={handleChange}
          className="w-full p-2 mb-3 bg-black border border-gray-700"/>

        <input name="password" type="password" placeholder="Password" onChange={handleChange}
          className="w-full p-2 mb-3 bg-black border border-gray-700"/>

        <button onClick={handleSubmit}
          className="w-full bg-yellow-500 text-black py-2 rounded">
          Register
        </button>
      </div>
    </div>
  );
}