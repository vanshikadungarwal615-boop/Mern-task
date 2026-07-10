import { useEffect, useState } from "react";
import api from "../api";
import TaskList from "../components/TaskList";
import Navbar from "../components/Navbar";
import "./Dashboard.css";


function Dashboard(){

  const [tasks,setTasks] = useState([]);

  const [darkMode,setDarkMode] = useState(false);


  const fetchTasks = async()=>{

    try{

      const res = await api.get("/tasks");
      setTasks(res.data);

    }catch(error){

      console.log(error);

    }

  };


  useEffect(()=>{

    fetchTasks();

  },[]);



  const total = tasks.length;


  const pending = tasks.filter(
    task => task.status === "Pending"
  ).length;


  const progress = tasks.filter(
    task => task.status === "In Progress"
  ).length;


  const completed = tasks.filter(
    task => task.status === "Completed"
  ).length;



  return(

    <div className={darkMode ? "dashboard dark" : "dashboard"}>


      <Navbar/>


      <button 
      className="mode-btn"
      onClick={()=>setDarkMode(!darkMode)}
      >

      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}

      </button>



      <div className="welcome">

        <h1>
          Task Manager Dashboard
        </h1>

        <p>
          Organize your work and track your progress
        </p>

      </div>



      <div className="stats">


        <div className="stat-card">

          <h3>Total Tasks</h3>
          <h1>{total}</h1>

        </div>



        <div className="stat-card">

          <h3>Pending</h3>
          <h1>{pending}</h1>

        </div>



        <div className="stat-card">

          <h3>In Progress</h3>
          <h1>{progress}</h1>

        </div>



        <div className="stat-card">

          <h3>Completed</h3>
          <h1>{completed}</h1>

        </div>


      </div>



      <div className="tasks-section">

        <TaskList/>

      </div>


    </div>

  );

}


export default Dashboard;