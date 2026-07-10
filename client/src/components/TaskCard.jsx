import { FaTrash, FaEdit } from "react-icons/fa";
import api from "../api";
import "./TaskCard.css";

function TaskCard({ task, refresh }) {

  const deleteTask = async () => {

    if (!window.confirm("Delete this task?")) return;

    try{
      await api.delete(`/tasks/${task._id}`);
      refresh();
    }
    catch(err){
      alert("Unable to delete task");
    }

  };

  const statusClass = task.status
    .toLowerCase()
    .replace(/\s+/g,"-");

  return (

    <div className={`task-card ${statusClass}`}>

      <div className="top">

        <h3>{task.title}</h3>

        <div className="icons">

          <FaEdit className="edit"/>

          <FaTrash
            className="delete"
            onClick={deleteTask}
          />

        </div>

      </div>

      <p>{task.description}</p>

      <span>{task.status}</span>

    </div>

  );

}

export default TaskCard;