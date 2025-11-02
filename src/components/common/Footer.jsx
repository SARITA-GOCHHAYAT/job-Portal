// src/components/common/Footer.jsx
const Footer = ({ theme }) => {
  return (
    <footer
      className={`
        py-5 text-center text-sm transition-colors duration-300
        border-t 
        ${theme === "light"
          ? "border-gray-300 text-gray-800 bg-light"
          : "border-gray-700 text-gray-400 bg-dark"
        }
      `}
    >
      © {new Date().getFullYear()} JobHunt. All rights reserved.
    </footer>
  );
};

export default Footer;
