import { useState } from "react";
import "./App.css";
import Form from "./Form";
import Task from "./Task";

function App() {
  const [tasks, setTasks] = useState([]);

  return (
    <div className="App" style={{ textAlign: "center", marginTop: "30px" }}>
      <Form tasks={tasks} setTasks={setTasks} />
      {tasks.map((task) => (
        <Task task={task} key={task.id} tasks={tasks} setTasks={setTasks} />
      ))}
    </div>
  );
}

export default App;
