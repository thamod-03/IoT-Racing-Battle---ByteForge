// src/components/LoginForm.jsx
import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

const LoginForm = ({ onLogin }) => {
  const [form, setForm] = useState({ username: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const usersRef = collection(db, "users");
    const q = query(usersRef, where("username", "==", form.username));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return setMessage("Username not found");

    let user = null;
    snapshot.forEach((doc) => {
      const data = doc.data();
      if (data.password === form.password)
        user = { id: doc.id, ...data };
    });

    if (user) onLogin(user);
    else setMessage("Incorrect password");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="username"
        placeholder="Username"
        value={form.username}
        onChange={handleChange}
        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition font-semibold"
      >
        Login
      </button>
      {message && <p className="text-center text-red-500">{message}</p>}
    </form>
  );
};

export default LoginForm;
