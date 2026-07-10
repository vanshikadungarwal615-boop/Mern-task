import { useState } from "react";
import api from "../api";
import "./TaskCard.css";

function TaskCard({ task, refresh }) {
  const [edit, setEdit] = useState(false);
  const [loading, setLoading] = useState(false);

  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);

  const updateTask = async () => {
    try {
      setLoading(true);

      await api.put(`/tasks/${task._id}`, {
        title,
        description,
        status,
      });

      setEdit(false);

      if (refresh) {
        await refresh();
      }

      alert("Task updated successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to update task.");
    } finally {
      setLoading(false);
    }
  };

  const deleteTask = async () => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      await api.delete(`/tasks/${task._id}`);

      if (refresh) {
        await refresh();
      }

      alert("Task deleted successfully!");
    } catch (error) {
      console.error(error);
      alert("Failed to delete task.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="task-card">
      {edit ? (
        <>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <div className="task-actions">
            <button
              onClick={updateTask}
              disabled={loading}
            >
              Save
            </button>

            <button
              onClick={() => setEdit(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </>
      ) : (
        <>
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <span className={`status ${task.status.toLowerCase().replace(/\s/g, "-")}`}>
            {task.status}
          </span>

          <div className="task-actions">
            <button onClick={() => setEdit(true)}>
              Edit
            </button>

            <button
              onClick={deleteTask}
              disabled={loading}
            >
              Delete
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default TaskCard;