import TaskItem from "./TaskItem";

const TaskList = ({
  tasks,
  onToggle,
  onEdit,
  onDelete,
  isDark,
  hasAnyTasks,
}) => {
  if (tasks.length === 0) {
    return (
      <div
        className={`p-12 text-center rounded-2xl ${
          isDark ? "bg-gray-800" : "bg-white"
        } border ${isDark ? "border-gray-700" : "border-gray-200"} shadow-sm`}
      >
        <p className="text-gray-500 dark:text-gray-400 text-lg">
          {!hasAnyTasks
            ? "🎯 No tasks yet. Start by adding your first task!"
            : "🔍 No tasks match your filters"}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          isDark={isDark}
        />
      ))}
    </div>
  );
};

export default TaskList;
