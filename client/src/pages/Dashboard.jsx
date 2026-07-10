import { useEffect, useState } from "react";
import api from "../api";
import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";
import "./Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const fetchTasks = async () => {
    try {
      const res = await api.get("/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    task => task.status === "Pending"
  ).length;

  const progressTasks = tasks.filter(
    task => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "Completed"
  ).length;

  return (
    <div className={darkMode ? "dashboard dark" : "dashboard"}>

      <Navbar />

      <div className="dashboard-header">

        <div>
          <h1>Task Manager Dashboard</h1>
          <p>Manage your work efficiently.</p>
        </div>

        <button
          className="mode-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>

      </div>

      <div className="stats">

        <div className="stat-card">
          <h3>Total</h3>
          <h1>{totalTasks}</h1>
        </div>

        <div className="stat-card">
          <h3>Pending</h3>
          <h1>{pendingTasks}</h1>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <h1>{progressTasks}</h1>
        </div>

        <div className="stat-card">
          <h3>Completed</h3>
          <h1>{completedTasks}</h1>
        </div>

      </div>

      <TaskList
        tasks={tasks}
        refresh={fetchTasks}
      />

    </div>
  );
}

export default Dashboard;