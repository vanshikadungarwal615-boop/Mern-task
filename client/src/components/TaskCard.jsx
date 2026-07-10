import { useState } from "react";
import api from "../api";
import "./TaskCard.css";

function TaskCard({ task, refresh }) {

  const [editMode, setEditMode] = useState(false);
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

      setEditMode(false);

      await refresh();

    } catch (error) {

      console.error(error);
      alert("Failed to update task");

    } finally {

      setLoading(false);

    }
  };

  const deleteTask = async () => {

    if (!window.confirm("Delete this task?")) return;

    try {

      setLoading(true);

      await api.delete(`/tasks/${task._id}`);

      await refresh();

    } catch (error) {

      console.error(error);
      alert("Failed to delete task");

    } finally {

      setLoading(false);

    }

  };

  return (

    <div className="task-card">

      {editMode ? (

        <>

          <input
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
            <option value="Pending">Pending</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>

          <div className="task-buttons">

            <button
              onClick={updateTask}
              disabled={loading}
            >
              Save
            </button>

            <button
              onClick={() => setEditMode(false)}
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

          <span className={`status ${task.status.toLowerCase().replace(/\s+/g, "-")}`}>
            {task.status}
          </span>

          <div className="task-buttons">

            <button
              onClick={() => setEditMode(true)}
            >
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