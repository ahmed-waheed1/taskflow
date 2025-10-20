import ThemeToggle from "./ThemeToggle";

const Header = ({ isDark, onToggleTheme }) => {
  return (
    <div className="flex items-center justify-between mb-8">
      <div>
        <h1
          className={`text-4xl font-bold ${
            isDark ? "text-white" : "text-gray-900"
          }`}
        >
          Task Flow
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Stay organized, stay productive
        </p>
      </div>
      <ThemeToggle isDark={isDark} onToggle={onToggleTheme} />
    </div>
  );
};

export default Header;
