// src/components/RegisterForm.jsx
import React, { useState } from "react";
import { db } from "../firebaseConfig";
import {
  collection,
  query,
  where,
  getDocs,
  doc,
  setDoc,
} from "firebase/firestore";

const RegisterForm = ({ onSuccess }) => {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword)
      return setMessage("Passwords do not match!");

    const usersRef = collection(db, "users");
    const q = query(usersRef, where("username", "==", form.username));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) return setMessage("Username already taken!");

    const newUserRef = doc(usersRef);
    await setDoc(newUserRef, {
      firstName: form.firstName,
      lastName: form.lastName,
      username: form.username,
      password: form.password,
      matchPlayed: 0,
      totalWin: 0,
      paths: {
        path1Matches: 0,
        path1Wins: 0,
        path2Matches: 0,
        path2Wins: 0,
        path3Matches: 0,
        path3Wins: 0,
      },
    });

    setMessage("Registered successfully!");
    onSuccess && onSuccess();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        name="firstName"
        placeholder="First Name"
        value={form.firstName}
        onChange={handleChange}
        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <input
        name="lastName"
        placeholder="Last Name"
        value={form.lastName}
        onChange={handleChange}
        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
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
      <input
        type="password"
        name="confirmPassword"
        placeholder="Confirm Password"
        value={form.confirmPassword}
        onChange={handleChange}
        className="w-full p-4 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
        required
      />
      <button
        type="submit"
        className="w-full bg-blue-600 text-white p-4 rounded-xl hover:bg-blue-700 transition font-semibold"
      >
        Register
      </button>
      {message && <p className="text-center text-red-500">{message}</p>}
    </form>
  );
};

export default RegisterForm;
