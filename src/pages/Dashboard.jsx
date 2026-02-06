import { useEffect, useState } from "react";
import { fetchTasks, createTask, deleteTask } from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const loadTasks = async () => {
    const data = await fetchTasks();
    setTasks(data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const add = async () => {
    if (!title.trim()) return;

    await createTask(title);
    setTitle("");
    loadTasks(); // reload after add
  };

  const removeTask = async (id) => {
    await deleteTask(id);

    // ✅ update UI instantly
    setTasks(prevTasks => prevTasks.filter(task => task.id !== id));
  };

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>

      <input
        placeholder="New Task"
        value={title}
        onChange={e => setTitle(e.target.value)}
      />
      <button onClick={add}>Add Task</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.title}
            <button onClick={() => removeTask(task.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
