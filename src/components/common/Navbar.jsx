import { motion } from "framer-motion";
import { Sun, Moon } from "lucide-react";

export default function Navbar({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45 }}
      className={`
        fixed top-0  -translate-x-1/2 z-30
        w-[100%] px-6 py-3 
        flex items-center justify-between
        backdrop-blur-md transition-all duration-300
        ${theme === "light"
          ? "bg-white/70 shadow-sm"
          : "bg-[#111827]/70 shadow-lg shadow-white/10"}
      `}
    >
      {/* Logo + Brand */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-r from-purple-500 to-indigo-500 shadow-md" />
        <h1 className="text-xl font-semibold">Job Finder</h1>
      </div>

      {/* Nav Links */}
      <ul className="flex items-center gap-6 text-sm font-medium">
        {/* <li className="hover:text-purple-400 transition cursor-pointer">Home</li> */}
        <li className="hover:text-purple-400 transition cursor-pointer">Jobs</li>
        <li className="hover:text-purple-400 transition cursor-pointer">Saved</li>

        {/* Theme Switcher */}
        <div
          onClick={toggleTheme}
          className={`ml-3 w-12 h-6 rounded-full flex items-center cursor-pointer px-1 transition hover:scale-105
            ${theme === "light" ? "bg-dark/20" : "bg-white/20"}
          `}
        >
          <div
            className={`w-5 h-5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 shadow-md flex items-center justify-center text-white text-[10px] transition-all duration-300
              ${theme === "dark" ? "translate-x-6" : ""}
            `}
          >
            {theme === "light" ? <Sun size={12} /> : <Moon size={12} />}
          </div>
        </div>

        {/* Sign In Button */}
        {/* <button className="ml-2 px-4 py-2 text-sm rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 shadow-sm hover:opacity-90 transition">
          Sign in
        </button> */}
         <button className="ml-2 px-4 py-2 rounded-lg bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-medium shadow-md hover:opacity-90 transition">
            Logout
          </button>
      </ul>
    </motion.nav>
  );
}
