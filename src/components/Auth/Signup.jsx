import { Sun, Moon } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import toast, { Toaster } from "react-hot-toast";

export default function Signup({ theme, setTheme }) {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("auth");
    if (isLoggedIn) {
      navigate("/");
    }
  }, [navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    // Check if email already exists
    const emailExists = users.find((u) => u.email === form.email);

    if (emailExists) {
      toast.error("Email already registered! Please login.");
      setTimeout(() => navigate("/login"), 1200);
      return;
    }

    const newUser = {
      fullName: form.fullName,
      email: form.email,
      password: form.password,
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem("users", JSON.stringify(updatedUsers));
    localStorage.setItem("auth", "true");
    localStorage.setItem("loggedInUser", JSON.stringify(newUser));

    toast.success("Registered successfully 🎉");

    setTimeout(() => navigate("/"), 1200);
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 transition-colors duration-300
        ${theme === "light" ? "bg-light text-dark" : "bg-dark text-light"}
      `}
    >
      <Toaster position="top-center" />

      {/* Theme Switcher */}
      <div
        onClick={toggleTheme}
        className={`fixed top-4 right-4 w-12 h-6 rounded-full flex items-center px-1 cursor-pointer transition hover:scale-105
          ${theme === "light" ? "bg-dark/20" : "bg-white/20"}
        `}
      >
        <div
          className={`w-5 h-5 rounded-full bg-primary shadow-md flex items-center justify-center text-white text-[10px] transition-all duration-300
            ${theme === "dark" ? "translate-x-6" : ""}
          `}
        >
          {theme === "light" ? <Sun size={12} /> : <Moon size={12} />}
        </div>
      </div>

      <div
        className={`w-full max-w-md rounded-xl shadow-lg p-8 transition-all duration-300
          ${theme === "light" ? "bg-white" : "bg-[#111827]/80 backdrop-blur-md"}
        `}
      >
        <h2 className="text-2xl font-bold mb-2 text-center">Create Account ✨</h2>
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-6">
          Join us and start your journey
        </p>

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="text-sm font-medium">Full Name</label>
            <input
              type="text"
              name="fullName"
              className={`w-full mt-1 px-4 py-2 rounded-lg border outline-none
                ${theme === "light" ? "bg-white border-gray-300" : "bg-transparent border-gray-700"}
              `}
              placeholder="Enter your name"
              value={form.fullName}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Email</label>
            <input
              type="email"
              name="email"
              className={`w-full mt-1 px-4 py-2 rounded-lg border outline-none
                ${theme === "light" ? "bg-white border-gray-300" : "bg-transparent border-gray-700"}
              `}
              placeholder="Enter your email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="text-sm font-medium">Password</label>
            <input
              type="password"
              name="password"
              className={`w-full mt-1 px-4 py-2 rounded-lg border outline-none
                ${theme === "light" ? "bg-white border-gray-300" : "bg-transparent border-gray-700"}
              `}
              placeholder="Create password"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full mt-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium shadow-md hover:opacity-90 transition"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-medium hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
