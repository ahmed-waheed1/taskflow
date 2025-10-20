import { useState } from "react";

const TaskForm = ({ onSubmit, onCancel, editingTask, isDark }) => {
  const [title, setTitle] = useState(editingTask?.title || "");
  const [description, setDescription] = useState(
    editingTask?.description || ""
  );
  const [category, setCategory] = useState(editingTask?.category || "Personal");

  const categories = [
    "Work",
    "Personal",
    "Study",
    "Health",
    "Shopping",
    "Other",
  ];

  const handleSubmit = () => {
    if (!title.trim()) return;

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      category,
    });

    setTitle("");
    setDescription("");
    setCategory("Personal");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Task title..."
          className={`w-full px-4 py-3 rounded-xl border ${
            isDark
              ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
          } focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200`}
          autoFocus
        />
      </div>

      <div>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description (optional)..."
          rows={3}
          className={`w-full px-4 py-3 rounded-xl border ${
            isDark
              ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500"
              : "bg-white border-gray-300 text-gray-900 placeholder-gray-400"
          } focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 resize-none`}
        />
      </div>

      <div>
        <label
          className={`block text-sm font-medium mb-2 ${
            isDark ? "text-gray-300" : "text-gray-700"
          }`}
        >
          Category
        </label>
        <div className="grid grid-cols-3 gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                category === cat
                  ? "bg-linear-to-r from-indigo-500 to-purple-500 text-white shadow-lg"
                  : isDark
                  ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={handleSubmit}
          className="flex-1 px-6 py-3 bg-linear-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200"
        >
          {editingTask ? "Update Task" : "Add Task"}
        </button>
        <button
          onClick={onCancel}
          className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
            isDark
              ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
              : "bg-gray-200 text-gray-700 hover:bg-gray-300"
          }`}
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default TaskForm;
