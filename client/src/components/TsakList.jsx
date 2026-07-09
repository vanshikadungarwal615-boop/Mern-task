import {useEffect,useState} from "react";
import api from "../api";

function TaskList(){

const [tasks,setTasks]=useState([]);

useEffect(()=>{
 api.get("/tasks")
 .then(res=>setTasks(res.data));
},[]);

return(
<div>
<h1>Task Manager</h1>

{tasks.map(task=>(
<div key={task._id}>
<h3>{task.title}</h3>
<p>{task.description}</p>
<p>{task.status}</p>
</div>
))}

</div>
)

}

export default TaskList;