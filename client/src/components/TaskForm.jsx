import { useState } from "react";
import api from "../api";
import "./TaskForm.css";

function TaskForm({ refresh }) {

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", {
        title,
        description,
        status,
      });

      setTitle("");
      setDescription("");
      setStatus("Pending");

      if (refresh) {
        refresh();
      }

    } catch (error) {
      console.log(error);
      alert("Task creation failed");
    }
  };


  return (

    <form className="task-form" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e)=>setTitle(e.target.value)}
        required
      />

      <textarea
        placeholder="Task description"
        value={description}
        onChange={(e)=>setDescription(e.target.value)}
      />

      <select
        value={status}
        onChange={(e)=>setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>In Progress</option>
        <option>Completed</option>
      </select>

      <button type="submit">
        Add Task
      </button>

    </form>

  );

}

export default TaskForm;