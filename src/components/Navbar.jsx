import { useApp } from "../context/AppContext";
import { useLocation } from "react-router-dom";

function Navbar() {
  const { darkMode, setDarkMode } = useApp();
  const location = useLocation();

  // Dynamic Title Logic
  const getPageTitle = () => {
    switch (location.pathname) {
      case "/": return "Dashboard Overview";
      case "/users": return "Users Management";
      case "/transactions": return "Transactions History";
      case "/settings": return "Account Settings";
      default: return "Admin Panel";
    }
  };

  return (
    <header className="flex items-center justify-between px-8 py-8">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
          {getPageTitle()}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Welcome back to your admin control center.
        </p>
      </div>

      <button
        onClick={() => setDarkMode(!darkMode)}
        className="flex items-center gap-2 px-4 py-2 rounded-xl font-medium border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm hover:bg-gray-50 dark:hover:bg-gray-700 transition-all"
      >
        {darkMode ? "Light Mode ☀️" : "Dark Mode 🌙"}
      </button>
    </header>
  );
}

export default Navbar;