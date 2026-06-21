import { BriefcaseBusiness, CalendarDays, Check, Dumbbell, Edit3, Trash2 } from "lucide-react";

const formatDate = (date) => {
  if (!date) return "No due date";
  return new Date(date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

function TaskCard({ task, onToggle, onEdit, onDelete }) {
  const CategoryIcon = task.category === "physical" ? Dumbbell : BriefcaseBusiness;

  return (
    <article className={task.isDone ? "task-card done" : "task-card"}>
      <div className="task-card-header">
        <button
          className={task.isDone ? "check-button checked" : "check-button"}
          onClick={() => onToggle(task._id)}
          aria-label="Toggle task status"
        >
          {task.isDone && <Check size={16} />}
        </button>
        <div>
          <h3>{task.title}</h3>
          <div className="task-meta">
            <span className="meta-pill">
              <CategoryIcon size={14} /> {task.category}
            </span>
            <span className={`priority-pill ${task.priority}`}>{task.priority}</span>
          </div>
        </div>
      </div>

      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-footer">
        <span className="date-text">
          <CalendarDays size={14} /> {formatDate(task.dueDate)}
        </span>

        <div className="task-actions">
          <button onClick={() => onEdit(task)} aria-label="Edit task">
            <Edit3 size={16} />
          </button>
          <button onClick={() => onDelete(task._id)} aria-label="Delete task">
            <Trash2 size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default TaskCard;
