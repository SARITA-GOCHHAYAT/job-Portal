// src/layout/layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const Layout = ({ theme, setTheme }) => {
  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300
  ${theme === "light" ? "bg-light text-dark" : "bg-dark text-light"}
`}>
      <Navbar theme={theme} setTheme={setTheme} />

      <main className="flex-1 pt-10">
        <Outlet />
      </main>

      <Footer theme={theme} />
    </div>
  );
};

export default Layout;
