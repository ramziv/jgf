import React from "react";
import { useSelector } from "react-redux";
import Task from "./Task";

const ListTask = () => {
  const tasks = useSelector((state) => state.todo.tasks);

  return (
    <div>
      {tasks.length === 0 ? (
        <p>No tasks yet.</p>
      ) : (
        tasks.map((t) => <Task key={t.id} task={t} />)
      )}
    </div>
  );
};

export default ListTask;
