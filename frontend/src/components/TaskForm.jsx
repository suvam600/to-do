import { useEffect, useState } from "react";

const emptyTask = {
  title: "",
  description: "",
  category: "work",
  priority: "medium",
  dueDate: "",
};

const formatDateForInput = (date) => {
  if (!date) return "";
  return new Date(date).toISOString().split("T")[0];
};

function TaskForm({ initialTask, onSave, onCancel }) {
  const [form, setForm] = useState(emptyTask);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (initialTask) {
      setForm({
        title: initialTask.title || "",
        description: initialTask.description || "",
        category: initialTask.category || "work",
        priority: initialTask.priority || "medium",
        dueDate: formatDateForInput(initialTask.dueDate),
      });
    } else {
      setForm(emptyTask);
    }
  }, [initialTask]);

  const handleChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (!form.title.trim()) {
      setError("Task title is required");
      return;
    }

    try {
      setSaving(true);
      await onSave({
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        dueDate: form.dueDate || null,
      });
      setForm(emptyTask);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <section className="task-form card">
      <div className="section-heading small">
        <div>
          <h2>{initialTask ? "Edit task" : "Add new task"}</h2>
          <p>Choose whether it belongs to work or physical tasks.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-grid">
          <label>
            Task title
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Example: Finish report or 30-minute walk"
              maxLength={120}
              required
            />
          </label>

          <label>
            Due date
            <input
              name="dueDate"
              type="date"
              value={form.dueDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Category
            <select name="category" value={form.category} onChange={handleChange}>
              <option value="work">Work Task</option>
              <option value="physical">Physical Task</option>
            </select>
          </label>

          <label>
            Priority
            <select name="priority" value={form.priority} onChange={handleChange}>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </label>
        </div>

        <label>
          Description
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="Optional notes about this task..."
            maxLength={500}
          />
        </label>

        {error && <div className="error-box">{error}</div>}

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={saving}>
            {saving ? "Saving..." : initialTask ? "Update Task" : "Save Task"}
          </button>
          <button className="secondary-button" type="button" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

export default TaskForm;
