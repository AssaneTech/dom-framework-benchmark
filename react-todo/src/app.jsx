import { useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);

  const addTasks = (count) => {
    const newTasks = [];
    for (let i = 0; i < count; i++) {
      newTasks.push({
        id: Date.now() + i,
        name: `Task ${i}`,
        priority: "Medium"
      });
    }
    setTasks(newTasks);
  };

  const updateTasks = () => {
    setTasks(tasks.map((t, i) =>
      i < 50 ? { ...t, priority: "High" } : t
    ));
  };

  const deleteTasks = () => {
    setTasks(tasks.slice(50));
  };

  return (
    <>
      <button onClick={() => addTasks(1000)}>Render 1000</button>
      <button onClick={updateTasks}>Update 50</button>
      <button onClick={deleteTasks}>Delete 50</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.name} - {task.priority}
          </li>
        ))}
      </ul>
    </>
  );
}
