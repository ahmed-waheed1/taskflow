import { Search, Filter } from "lucide-react";

const SearchFilter = ({
  searchQuery,
  onSearchChange,
  categories,
  filterCategory,
  onCategoryChange,
  filterStatus,
  onStatusChange,
  isDark,
}) => {
  return (
    <div className="mb-6 space-y-4">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } border ${isDark ? "border-gray-700" : "border-gray-200"} shadow-sm`}
      >
        <Search size={20} className="text-gray-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search tasks..."
          className={`flex-1 bg-transparent outline-none ${
            isDark
              ? "text-white placeholder-gray-500"
              : "text-gray-900 placeholder-gray-400"
          }`}
        />
      </div>

      <div className="flex flex-wrap gap-2">
        <Filter size={18} className="text-gray-400 mt-2" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategoryChange(cat)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filterCategory === cat
                ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                : isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {cat}
          </button>
        ))}
        <div className="w-px bg-gray-300 dark:bg-gray-700 mx-1" />
        {["All", "Pending", "Completed"].map((status) => (
          <button
            key={status}
            onClick={() => onStatusChange(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              filterStatus === status
                ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                : isDark
                ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                : "bg-white text-gray-700 hover:bg-gray-100"
            }`}
          >
            {status}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchFilter;
