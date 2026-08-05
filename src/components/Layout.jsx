// src/components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import NavMenu from "./NavMenu";
import Footer from "./Footer";

const Layout = () => {
  return (
    <div>
      {/* Navigation will appear on every page */}
      <NavMenu />

      {/* This is where the page content will render */}
      <main className="pt-4">
        <Outlet />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default Layout;
