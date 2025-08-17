import React, { useState } from "react";

function Form({ tasks, setTasks }) {
  const [taskInput, setTaskInput] = useState("");

  function handleTaskChange(e) {
    setTaskInput(e.target.value);
  }

  function handleSave() {
    if (taskInput.trim() !== "") {
      const newTask = { id: Date.now(), text: taskInput };
      const updatedTasks = [...tasks, newTask];
      setTasks(updatedTasks);
      localStorage.setItem("todo", JSON.stringify(updatedTasks));
      setTaskInput(""); // clear input
    }
  }

  return (
    <div>
      <input type="text" value={taskInput} onChange={handleTaskChange} />
      <button onClick={handleSave}>Save</button>
    </div>
  );
}

export default Form;
