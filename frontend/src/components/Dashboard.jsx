import { useEffect, useMemo, useState } from "react";
import { LogOut, PlusCircle, Search, Trash2 } from "lucide-react";
import { apiRequest } from "../api.js";
import Stats from "./Stats.jsx";
import TaskForm from "./TaskForm.jsx";
import TaskCard from "./TaskCard.jsx";

const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
  { value: "physical", label: "Physical" },
  { value: "work", label: "Work" },
  { value: "high", label: "High Priority" },
];

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const data = await apiRequest("/tasks");
      setTasks(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const text = `${task.title} ${task.description}`.toLowerCase();
      const matchesSearch = text.includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        (filter === "pending" && !task.isDone) ||
        (filter === "completed" && task.isDone) ||
        (filter === "physical" && task.category === "physical") ||
        (filter === "work" && task.category === "work") ||
        (filter === "high" && task.priority === "high");

      return matchesSearch && matchesFilter;
    });
  }, [tasks, filter, search]);

  const handleSaveTask = async (payload) => {
    const endpoint = editingTask ? `/tasks/${editingTask._id}` : "/tasks";
    const method = editingTask ? "PUT" : "POST";

    const savedTask = await apiRequest(endpoint, {
      method,
      body: JSON.stringify(payload),
    });

    if (editingTask) {
      setTasks((prev) => prev.map((task) => (task._id === savedTask._id ? savedTask : task)));
    } else {
      setTasks((prev) => [savedTask, ...prev]);
    }

    setEditingTask(null);
    setShowForm(false);
  };

  const handleToggleTask = async (taskId) => {
    const updated = await apiRequest(`/tasks/${taskId}/toggle`, { method: "PATCH" });
    setTasks((prev) => prev.map((task) => (task._id === updated._id ? updated : task)));
  };

  const handleDeleteTask = async (taskId) => {
    await apiRequest(`/tasks/${taskId}`, { method: "DELETE" });
    setTasks((prev) => prev.filter((task) => task._id !== taskId));
  };

  const handleClearCompleted = async () => {
    await apiRequest("/tasks/clear/completed", { method: "DELETE" });
    setTasks((prev) => prev.filter((task) => !task.isDone));
  };

  const startEdit = (task) => {
    setEditingTask(task);
    setShowForm(true);
  };

  const completedCount = tasks.filter((task) => task.isDone).length;

  return (
    <main className="dashboard-page">
      <header className="topbar">
        <div>
          <p className="eyebrow">Your task dashboard</p>
          <h1>Hello, {user.name}</h1>
        </div>
        <button className="secondary-button" onClick={onLogout}>
          <LogOut size={18} /> Logout
        </button>
      </header>

      <Stats tasks={tasks} />

      <section className="toolbar card">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search tasks..."
          />
        </div>

        <button
          className="primary-button compact"
          onClick={() => {
            setEditingTask(null);
            setShowForm((prev) => !prev);
          }}
        >
          <PlusCircle size={18} /> {showForm ? "Close" : "Add Task"}
        </button>
      </section>

      <section className="filter-row">
        {filters.map((item) => (
          <button
            key={item.value}
            className={filter === item.value ? "filter-chip active" : "filter-chip"}
            onClick={() => setFilter(item.value)}
          >
            {item.label}
          </button>
        ))}
      </section>

      {showForm && (
        <TaskForm
          initialTask={editingTask}
          onSave={handleSaveTask}
          onCancel={() => {
            setShowForm(false);
            setEditingTask(null);
          }}
        />
      )}

      <section className="task-section">
        <div className="section-heading">
          <div>
            <h2>Tasks</h2>
            <p>
              {completedCount} completed out of {tasks.length} total tasks
            </p>
          </div>
          {completedCount > 0 && (
            <button className="danger-button" onClick={handleClearCompleted}>
              <Trash2 size={16} /> Clear completed
            </button>
          )}
        </div>

        {error && <div className="error-box">{error}</div>}

        {loading ? (
          <div className="empty-state card">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state card">
            <h3>No tasks found</h3>
            <p>Add your first work or physical task to start tracking your day.</p>
          </div>
        ) : (
          <div className="task-grid">
            {filteredTasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onToggle={handleToggleTask}
                onEdit={startEdit}
                onDelete={handleDeleteTask}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Dashboard;
