import React from "react";

import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-white px-4">
      
    
      

      <h1 className="text-4xl font-bold mb-4">Welcome to Our App</h1>
      <p className="text-lg opacity-80 text-center max-w-md">
        This is a demo homepage with a theme toggle feature. Switch between Light and Dark mode anytime!
      </p>

      <div className="flex gap-4 mt-8">
        <Link
          to="/login"
          className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
        >
          Login
        </Link>

        <Link
          to="/signup"
          className="px-6 py-2 rounded-md bg-gray-200 dark:bg-gray-800 dark:text-white hover:bg-gray-300 dark:hover:bg-gray-700 transition"
        >
          Sign Up
        </Link>
      </div>
    </div>
  );
};

export default Home;
