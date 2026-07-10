import { useState } from "react";
import api from "../api";
import "./TaskForm.css";

function TaskForm({ refresh }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Please enter a task title.");
      return;
    }

    try {
      setLoading(true);

      await api.post("/tasks", {
        title,
        description,
        status,
      });

      setTitle("");
      setDescription("");
      setStatus("Pending");

      if (refresh) {
        await refresh();
      }

    } catch (error) {
      console.error(error);
      alert("Task creation failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Enter task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Enter task description"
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

      <button
        type="submit"
        disabled={loading}
      >
        {loading ? "Adding..." : "Add Task"}
      </button>

    </form>
  );
}

export default TaskForm;