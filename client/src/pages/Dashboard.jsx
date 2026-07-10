import Navbar from "../components/Navbar";
import TaskList from "../components/TaskList";
import "./Dashboard.css";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard">

        <div className="dashboard-header">

          <h1>Task Dashboard</h1>

          <p>
            Organize your work efficiently
          </p>

        </div>

        <div className="stats">

          <div className="card total">
            <h2>Total Tasks</h2>
            <h1>12</h1>
          </div>

          <div className="card pending">
            <h2>Pending</h2>
            <h1>5</h1>
          </div>

          <div className="card progress">
            <h2>In Progress</h2>
            <h1>4</h1>
          </div>

          <div className="card complete">
            <h2>Completed</h2>
            <h1>3</h1>
          </div>

        </div>

        <TaskList />

      </div>

    </>
  );
}

export default Dashboard;