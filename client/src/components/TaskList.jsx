import { useEffect, useState } from "react";
import api from "../api";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import "./TaskList.css";

function TaskList() {

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const fetchTasks = () => {
    api.get("/tasks")
      .then((res) => setTasks(res.data))
      .catch((err) => console.log(err));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const filteredTasks = tasks.filter((task) => {

    const matchSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    const matchFilter =
      filter === "All" || task.status === filter;

    return matchSearch && matchFilter;

  });

  return (

    <div className="task-container">

      <div className="task-header">

        <h2>Your Tasks</h2>

        <TaskForm refresh={fetchTasks}/>

      </div>

      <div className="toolbar">

        <input
          type="text"
          placeholder="Search Task..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e)=>setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Pending</option>
          <option>In Progress</option>
          <option>Completed</option>
        </select>

      </div>

      <div className="task-grid">

        {filteredTasks.map(task=>(
          <TaskCard
            key={task._id}
            task={task}
            refresh={fetchTasks}
          />
        ))}

      </div>

    </div>

  );

}

export default TaskList;