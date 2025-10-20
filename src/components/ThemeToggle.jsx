import { Sun, Moon } from "lucide-react";

const ThemeToggle = ({ isDark, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className={`p-3 rounded-full transition-all duration-300 ${
        isDark
          ? "bg-yellow-400 text-gray-900 hover:bg-yellow-300"
          : "bg-indigo-600 text-white hover:bg-indigo-700"
      }`}
      aria-label="Toggle theme"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};

export default ThemeToggle;
