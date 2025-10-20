import ProgressBar from "./ProgressBar";

const ProgressOverview = ({ categoryStats, isDark }) => {
  if (categoryStats.length === 0) return null;

  return (
    <div
      className={`p-6 rounded-2xl mb-6 ${
        isDark ? "bg-gray-800" : "bg-white"
      } shadow-lg border ${isDark ? "border-gray-700" : "border-gray-200"}`}
    >
      <h2
        className={`text-xl font-semibold mb-4 ${
          isDark ? "text-white" : "text-gray-900"
        }`}
      >
        Progress Overview
      </h2>
      <div className="space-y-4">
        {categoryStats.map((stat) => (
          <ProgressBar key={stat.category} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default ProgressOverview;
