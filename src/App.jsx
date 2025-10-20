import { useState, useEffect } from "react";
import { Plus } from "lucide-react";
import Header from "./components/Header";
import ProgressOverview from "./components/ProgressOverview";
import SearchFilter from "./components/SearchFilter";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import StatsFooter from "./components/StatsFooter";

export default function App() {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved
      ? saved === "dark"
      : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("tasks");
    return saved ? JSON.parse(saved) : [];
  });

  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    localStorage.setItem("theme", isDark ? "dark" : "light");
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: Date.now(),
      ...taskData,
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setTasks([newTask, ...tasks]);
    setShowForm(false);
  };

  const updateTask = (taskData) => {
    setTasks(
      tasks.map((task) =>
        task.id === editingTask.id ? { ...task, ...taskData } : task
      )
    );
    setEditingTask(null);
    setShowForm(false);
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const categories = ["All", ...new Set(tasks.map((t) => t.category))];

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === "All" || task.category === filterCategory;
    const matchesStatus =
      filterStatus === "All" ||
      (filterStatus === "Completed" && task.completed) ||
      (filterStatus === "Pending" && !task.completed);
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categoryStats = categories.slice(1).map((cat) => {
    const categoryTasks = tasks.filter((t) => t.category === cat);
    const completed = categoryTasks.filter((t) => t.completed).length;
    return { category: cat, completed, total: categoryTasks.length };
  });

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark
          ? "bg-linear-to-br from-gray-900 via-gray-800 to-gray-900"
          : "bg-linear-to-br from-blue-50 via-indigo-50 to-purple-50"
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Header isDark={isDark} onToggleTheme={() => setIsDark(!isDark)} />

        <ProgressOverview categoryStats={categoryStats} isDark={isDark} />

        <SearchFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          categories={categories}
          filterCategory={filterCategory}
          onCategoryChange={setFilterCategory}
          filterStatus={filterStatus}
          onStatusChange={setFilterStatus}
          isDark={isDark}
        />

        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="w-full mb-6 px-6 py-4 bg-linear-to-r from-indigo-500 to-purple-500 text-white rounded-xl font-medium hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2"
          >
            <Plus size={20} />
            Add New Task
          </button>
        )}

        {showForm && (
          <div
            className={`p-6 rounded-2xl mb-6 ${
              isDark ? "bg-gray-800" : "bg-white"
            } shadow-lg border ${
              isDark ? "border-gray-700" : "border-gray-200"
            }`}
          >
            <h2
              className={`text-xl font-semibold mb-4 ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              {editingTask ? "Edit Task" : "Add New Task"}
            </h2>
            <TaskForm
              onSubmit={editingTask ? updateTask : addTask}
              onCancel={() => {
                setShowForm(false);
                setEditingTask(null);
              }}
              editingTask={editingTask}
              isDark={isDark}
            />
          </div>
        )}

        <TaskList
          tasks={filteredTasks}
          onToggle={toggleTask}
          onEdit={startEdit}
          onDelete={deleteTask}
          isDark={isDark}
          hasAnyTasks={tasks.length > 0}
        />

        <StatsFooter tasks={tasks} isDark={isDark} />
      </div>
    </div>
  );
}
