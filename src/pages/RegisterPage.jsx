// src/pages/RegisterPage.jsx
import React from "react";
import RegisterForm from "../components/RegisterForm";

const RegisterPage = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
    <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8">
      {/* Header */}
      <div className="mb-6 text-center">
        <div className="mx-auto mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-3xl">
          🏁
        </div>
        <h2 className="text-2xl font-bold text-gray-900">IoT Racing Battle</h2>
        <p className="text-gray-500 mt-1">Create your account to get started</p>
      </div>

      {/* Form */}
      <RegisterForm />

      {/* Footer */}
      <div className="mt-6 text-center text-gray-500 text-sm">
        Already have an account?{" "}
        <a
          href="/login"
          className="font-semibold text-blue-600 hover:underline"
        >
          Login
        </a>
      </div>
    </div>
  </div>
);

export default RegisterPage;
