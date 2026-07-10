import { useState } from "react";
import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";
import "./Dashboard.css";

function Dashboard() {

  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    (task) => task.status === "Pending"
  ).length;

  const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
  ).length;

  const completedTasks = tasks.filter(
    (task) => task.status === "Completed"
  ).length;

  return (
    <div className={darkMode ? "dashboard dark" : "dashboard"}>

      <Navbar />

      <div className="dashboard-header">

        <div className="welcome">

          <h1>Task Manager Dashboard</h1>

          <p>
            Organize your work, track your progress and stay productive.
          </p>

        </div>

        <button
          className="mode-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>

      </div>

      <div className="stats">

        <div className="stat-card total">
          <h3>Total Tasks</h3>
          <h1>{totalTasks}</h1>
        </div>

        <div className="stat-card pending">
          <h3>Pending</h3>
          <h1>{pendingTasks}</h1>
        </div>

        <div className="stat-card progress">
          <h3>In Progress</h3>
          <h1>{progressTasks}</h1>
        </div>

        <div className="stat-card completed">
          <h3>Completed</h3>
          <h1>{completedTasks}</h1>
        </div>

      </div>

      <div className="tasks-section">

        <TaskList
          onUpdate={(updatedTasks) => {
            setTasks(updatedTasks);
          }}
        />

      </div>

    </div>
  );
}

export default Dashboard;