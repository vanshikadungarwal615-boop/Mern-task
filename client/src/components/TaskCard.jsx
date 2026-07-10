import {useState} from "react";
import api from "../api";
import "./TaskCard.css";


function TaskCard({task,refresh}){

const [edit,setEdit]=useState(false);

const [title,setTitle]=useState(task.title);
const [description,setDescription]=useState(task.description);
const [status,setStatus]=useState(task.status);



const updateTask=async()=>{

await api.put(`/tasks/${task._id}`,{
title,
description,
status
});

setEdit(false);

refresh();

};



const deleteTask=async()=>{

await api.delete(`/tasks/${task._id}`);

refresh();

};



return(

<div className="task-card">


{edit ? (

<>

<input
value={title}
onChange={(e)=>setTitle(e.target.value)}
/>


<textarea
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


<button onClick={updateTask}>
Save
</button>


</>

):(


<>

<h3>{task.title}</h3>

<p>{task.description}</p>

<span>{task.status}</span>


<div>

<button onClick={()=>setEdit(true)}>
Edit
</button>


<button onClick={deleteTask}>
Delete
</button>

</div>

</>

)}


</div>

)

}

export default TaskCard;