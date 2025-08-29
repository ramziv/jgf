import React from "react";
import { useDispatch } from "react-redux";
import { toggleTask, deleteTask } from "../redux/todoSlice";

const Task = ({ task }) => {
  const dispatch = useDispatch();

  return (
    <div>
      <span
        style={{
          textDecoration: task.isDone ? "line-through" : "none",
          marginRight: "10px",
        }}
      >
        {task.description}
      </span>
      <button onClick={() => dispatch(toggleTask(task.id))}>
        {task.isDone ? "Undo" : "Done"}
      </button>
      <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
    </div>
  );
};

export default Task;
