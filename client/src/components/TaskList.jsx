import { useEffect, useState } from "react";
import api from "../api";
import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";


function TaskList({ onUpdate }) {

  const [tasks, setTasks] = useState([]);


  const fetchTasks = async () => {

    try {

      const res = await api.get("/tasks");

      setTasks(res.data);

      // send latest data to Dashboard
      if (onUpdate) {
        onUpdate(res.data);
      }

    } catch (error) {

      console.log(error);

    }

  };


  useEffect(() => {

    fetchTasks();

  }, []);



  return (

    <div>

      <TaskForm refresh={fetchTasks}/>


      <h2>
        Your Tasks
      </h2>


      {
        tasks.length === 0 ? (

          <h3>No tasks available</h3>

        ) : (

          tasks.map((task)=>(

            <TaskCard
              key={task._id}
              task={task}
              refresh={fetchTasks}
            />

          ))

        )
      }


    </div>

  );

}


export default TaskList;