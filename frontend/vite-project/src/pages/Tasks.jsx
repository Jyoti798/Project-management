import React, { useEffect, useState } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "../api/taskApi";
import useAuth from "../hooks/useAuth";

export default function Task({ projectId }) {
  const { token } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");

  const fetchTasks = async () => {
    const data = await getTasks(projectId, token);
    setTasks(data);
  };

  useEffect(() => {
    if (projectId) fetchTasks();
  }, [projectId]);

  const handleCreate = async () => {
    if (!newTitle) return;
    await createTask({ title: newTitle, project: projectId }, token);
    setNewTitle("");
    fetchTasks();
  };

  const handleUpdate = async (task) => {
    const title = prompt("Enter new title:", task.title);
    if (!title) return;
    await updateTask(task._id, { ...task, title }, token);
    fetchTasks();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this task?")) {
      await deleteTask(id, token);
      fetchTasks();
    }
  };

  return (
    <div className="task-page">
      <h2>Tasks</h2>
      <input className="task-input" value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="New Task" />
      <button className="task-btn" onClick={handleCreate}>Add Task</button>
      <ul className="task-list">
        {tasks.map((task) => (
          <li key={task._id} className="task-item">
            {task.title} - {task.status || "pending"}
            <button className="task-update" onClick={() => handleUpdate(task)}>Edit</button>
            <button className="task-delete" onClick={() => handleDelete(task._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
