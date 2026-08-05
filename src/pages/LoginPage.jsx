// src/pages/LoginPage.jsx
import React, { useEffect } from "react";
import LoginForm from "../components/LoginForm";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ onLogin, loggedInUsers }) => {
  const navigate = useNavigate();

  // Navigate automatically when 2 users are logged in
  useEffect(() => {
    if (loggedInUsers.length === 2) {
      navigate("/lap-selection");
    }
  }, [loggedInUsers, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-xl p-8">
        {/* Header */}
        <div className="mb-6 text-center">
          <div className="mx-auto mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 text-3xl">
            🏁
          </div>
          <h2 className="text-2xl font-bold text-gray-900">IoT Racing Battle</h2>
          <p className="text-gray-500 mt-1">Welcome back! Please login to continue</p>
        </div>

        {/* Form */}
        <LoginForm onLogin={onLogin} />

        {/* Logged users */}
        <p className="text-center text-gray-500 mt-4">
          {loggedInUsers.length} / 2 users logged in
        </p>

        {/* Footer / Register link */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          Don't have an account?{" "}
          <a
            href="/register"
            className="font-semibold text-blue-600 hover:underline"
          >
            Register now
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
