import React from "react";

function Task({ task, tasks, setTasks }) {
  function handleDelete() {
    const updatedTasks = tasks.filter((t) => t.id !== task.id);
    setTasks(updatedTasks);
    localStorage.setItem("todo", JSON.stringify(updatedTasks));
  }

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px",
      }}
    >
      <span>{task.text}</span>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default Task;
