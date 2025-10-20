const StatsFooter = ({ tasks, isDark }) => {
  if (tasks.length === 0) return null;

  const completedCount = tasks.filter((t) => t.completed).length;
  const pendingCount = tasks.filter((t) => !t.completed).length;

  return (
    <div
      className={`mt-8 p-4 rounded-xl ${
        isDark ? "bg-gray-800" : "bg-white"
      } border ${isDark ? "border-gray-700" : "border-gray-200"} shadow-sm`}
    >
      <div className="flex justify-around text-center">
        <div>
          <p className="text-2xl font-bold text-indigo-500">{tasks.length}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Total</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-green-500">{completedCount}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Completed</p>
        </div>
        <div>
          <p className="text-2xl font-bold text-orange-500">{pendingCount}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">Pending</p>
        </div>
      </div>
    </div>
  );
};

export default StatsFooter;
