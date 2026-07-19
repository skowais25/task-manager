import { useState, useEffect, useCallback } from "react";
import api from "../api/axios";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";

const CATEGORIES = ["All", "Work", "Personal", "Study", "Health", "Other"];

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = filterCategory !== "All" ? { category: filterCategory } : {};
      const { data } = await api.get("/tasks", { params });
      setTasks(data);
      setError("");
    } catch (err) {
      setError("Couldn't load tasks. Check that the backend server is running.");
    } finally {
      setLoading(false);
    }
  }, [filterCategory]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  const handleCreateOrUpdate = async (form) => {
    try {
      if (editingTask) {
        const { data } = await api.put(`/tasks/${editingTask._id}`, form);
        setTasks((prev) => prev.map((t) => (t._id === data._id ? data : t)));
        setEditingTask(null);
      } else {
        const { data } = await api.post("/tasks", form);
        setTasks((prev) => [data, ...prev]);
      }
    } catch (err) {
      setError(err.response?.data?.message || "Couldn't save the task.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      setTasks((prev) => prev.filter((t) => t._id !== id));
    } catch (err) {
      setError("Couldn't delete the task.");
    }
  };

  const handleStatusChange = async (id, status) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, { status });
      setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setError("Couldn't update the task status.");
    }
  };

  const pendingCount = tasks.filter((t) => t.status !== "Completed").length;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-ink">Your tasks</h1>
        <p className="mt-1 text-sm text-ink/50">
          {pendingCount === 0 ? "All caught up." : `${pendingCount} task${pendingCount === 1 ? "" : "s"} still open.`}
        </p>
      </header>

      {error && (
        <p className="mb-6 rounded-lg bg-clay/10 px-4 py-2.5 text-sm text-clay">{error}</p>
      )}

      <div className="mb-8">
        <TaskForm
          onSubmit={handleCreateOrUpdate}
          editingTask={editingTask}
          onCancelEdit={() => setEditingTask(null)}
        />
      </div>

      <div className="mb-5 flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              filterCategory === cat
                ? "bg-ink text-white"
                : "border border-ink/15 text-ink/60 hover:border-ink/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-sm text-ink/50">Loading tasks…</p>
      ) : (
        <TaskList
          tasks={tasks}
          onEdit={setEditingTask}
          onDelete={handleDelete}
          onStatusChange={handleStatusChange}
        />
      )}
    </div>
  );
};

export default Dashboard;
