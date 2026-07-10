import TaskCard from "./TaskCard";
import TaskForm from "./TaskForm";
import "./TaskList.css";

function TaskList({ tasks, refresh }) {

  return (

    <div className="task-list">

      <TaskForm refresh={refresh} />

      <h2 className="task-heading">
        Your Tasks
      </h2>

      {tasks.length === 0 ? (

        <div className="empty-task">

          <h3>📋 No Tasks Yet</h3>

          <p>
            Click <b>Add Task</b> to create your first task.
          </p>

        </div>

      ) : (

        tasks.map((task) => (

          <TaskCard
            key={task._id}
            task={task}
            refresh={refresh}
          />

        ))

      )}

    </div>

  );

}

export default TaskList;