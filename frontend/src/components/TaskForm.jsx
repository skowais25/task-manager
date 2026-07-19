import { useState, useEffect } from "react";

const CATEGORIES = ["Work", "Personal", "Study", "Health", "Other"];
const PRIORITIES = ["Low", "Medium", "High"];

const emptyForm = {
  title: "",
  description: "",
  category: "Other",
  priority: "Medium",
  dueDate: "",
};

const TaskForm = ({ onSubmit, editingTask, onCancelEdit }) => {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || "",
        description: editingTask.description || "",
        category: editingTask.category || "Other",
        priority: editingTask.priority || "Medium",
        dueDate: editingTask.dueDate ? editingTask.dueDate.substring(0, 10) : "",
      });
    } else {
      setForm(emptyForm);
    }
  }, [editingTask]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    onSubmit(form);
    setForm(emptyForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm"
    >
      <h2 className="font-display text-lg font-semibold text-ink">
        {editingTask ? "Edit task" : "New task"}
      </h2>

      <div className="mt-4 grid gap-4">
        <div>
          <label className="mb-1 block text-sm font-medium text-ink/70">Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="What needs doing?"
            required
            className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm focus:border-moss focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-ink/70">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={2}
            placeholder="Optional details"
            className="w-full rounded-lg border border-ink/15 px-3 py-2 text-sm focus:border-moss focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="mb-1 block text-sm font-medium text-ink/70">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
              className="w-full rounded-lg border border-ink/15 px-2 py-2 text-sm focus:border-moss focus:outline-none"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink/70">Priority</label>
            <select
              name="priority"
              value={form.priority}
              onChange={handleChange}
              className="w-full rounded-lg border border-ink/15 px-2 py-2 text-sm focus:border-moss focus:outline-none"
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-ink/70">Due date</label>
            <input
              type="date"
              name="dueDate"
              value={form.dueDate}
              onChange={handleChange}
              className="w-full rounded-lg border border-ink/15 px-2 py-2 text-sm focus:border-moss focus:outline-none"
            />
          </div>
        </div>
      </div>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          className="rounded-full bg-moss px-5 py-2 text-sm font-medium text-white transition hover:bg-moss/90"
        >
          {editingTask ? "Save changes" : "Add task"}
        </button>
        {editingTask && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="rounded-full border border-ink/20 px-5 py-2 text-sm font-medium text-ink/70 transition hover:border-ink/40"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
