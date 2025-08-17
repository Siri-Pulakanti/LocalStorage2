import React from "react";

function Form({ task, setTask }) {
  function handleTaskChange(e) {
    setTask(e.target.value);
  }
  return (
    <div>
      <input type="text" value={task} onChange={(e) => handleTaskChange(e)} />
    </div>
  );
}

export default Form;
