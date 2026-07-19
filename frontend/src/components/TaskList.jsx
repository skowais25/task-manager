import TaskItem from "./TaskItem";

const TaskList = ({ tasks, onEdit, onDelete, onStatusChange }) => {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-ink/20 p-10 text-center">
        <p className="font-display text-lg text-ink/60">Nothing here yet.</p>
        <p className="mt-1 text-sm text-ink/40">Add a task above to get started.</p>
      </div>
    );
  }

  return (
    <ul className="flex flex-col gap-3">
      {tasks.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusChange={onStatusChange}
        />
      ))}
    </ul>
  );
};

export default TaskList;
