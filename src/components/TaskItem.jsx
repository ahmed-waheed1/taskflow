import { CheckCircle2, Circle, Edit2, Trash2 } from "lucide-react";

const TaskItem = ({ task, onToggle, onEdit, onDelete, isDark }) => {
  return (
    <div
      className={`p-4 rounded-xl transition-all duration-300 ${
        isDark ? "bg-gray-800 hover:bg-gray-750" : "bg-white hover:bg-gray-50"
      } border ${
        isDark ? "border-gray-700" : "border-gray-200"
      } shadow-sm hover:shadow-md`}
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggle(task.id)}
          className="mt-0.5 shrink-0 transition-colors duration-200"
        >
          {task.completed ? (
            <CheckCircle2 size={24} className="text-green-500" />
          ) : (
            <Circle size={24} className="text-gray-400 hover:text-indigo-500" />
          )}
        </button>

        <div className="flex-1 min-w-0">
          <h3
            className={`font-medium transition-all duration-200 ${
              task.completed
                ? "line-through text-gray-500"
                : isDark
                ? "text-white"
                : "text-gray-900"
            }`}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {task.description}
            </p>
          )}
          <div className="mt-2 flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-linear-to-r from-indigo-500 to-purple-500 text-white">
              {task.category}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(task)}
            className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <Edit2 size={18} className="text-gray-500 dark:text-gray-400" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors duration-200"
          >
            <Trash2 size={18} className="text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;
