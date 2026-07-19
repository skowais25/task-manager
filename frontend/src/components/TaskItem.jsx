const priorityStyles = {
  High: "bg-clay/15 text-clay",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-moss/15 text-moss",
};

const statusStyles = {
  Pending: "border-ink/20 text-ink/60",
  "In Progress": "border-amber-400 text-amber-700",
  Completed: "border-moss text-moss",
};

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
  return (
    <li className="flex flex-col gap-3 rounded-2xl border border-ink/10 bg-white p-5 shadow-sm sm:flex-row sm:items-start sm:justify-between">
      <div className="flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <h3
            className={`font-display text-base font-semibold ${
              task.status === "Completed" ? "text-ink/40 line-through" : "text-ink"
            }`}
          >
            {task.title}
          </h3>
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${priorityStyles[task.priority]}`}>
            {task.priority}
          </span>
          <span className="rounded-full bg-ink/5 px-2.5 py-0.5 text-xs font-medium text-ink/60">
            {task.category}
          </span>
        </div>

        {task.description && (
          <p className="mt-1.5 text-sm text-ink/60">{task.description}</p>
        )}

        {task.dueDate && (
          <p className="mt-1.5 text-xs text-ink/40">
            Due {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <select
          value={task.status}
          onChange={(e) => onStatusChange(task._id, e.target.value)}
          className={`rounded-full border bg-white px-3 py-1 text-xs font-medium focus:outline-none ${statusStyles[task.status]}`}
        >
          <option value="Pending">Pending</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>
        <button
          onClick={() => onEdit(task)}
          className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/70 transition hover:border-moss hover:text-moss"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(task._id)}
          className="rounded-full border border-ink/15 px-3 py-1 text-xs font-medium text-ink/70 transition hover:border-clay hover:text-clay"
        >
          Delete
        </button>
      </div>
    </li>
  );
};

export default TaskItem;
