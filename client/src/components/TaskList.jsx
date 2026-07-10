import { useEffect, useState } from "react";
import api from "../api";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import "./TaskList.css";

function TaskList({ onUpdate }) {

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    try {

      setLoading(true);

      const res = await api.get("/tasks");

      setTasks(res.data);

      if (onUpdate) {
        onUpdate(res.data);
      }

    } catch (error) {

      console.error(error);

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    fetchTasks();

  }, []);

  return (
    <div className="task-list">

      <TaskForm refresh={fetchTasks} />

      <h2>Your Tasks</h2>

      {loading ? (

        <p>Loading tasks...</p>

      ) : tasks.length === 0 ? (

        <div className="empty-state">
          <h3>📋 No Tasks Yet</h3>
          <p>Create your first task to get started.</p>
        </div>

      ) : (

        tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            refresh={fetchTasks}
          />
        ))

      )}

    </div>
  );
}

export default TaskList;