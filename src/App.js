import { useState } from "react";
import "./App.css";
import Form from "./Form";

function App() {
  const [task, setTask] = useState[""];
  const [deleteTask, setDeleteTask] = useState();
  return (
    <div className="App">
      <Form task={task} setTask={setTask} />
    </div>
  );
}

export default App;
