import { useEffect, useState } from "react";
import { getAllTasks, createTask, updateTask, deleteTask } from "../api/taskApi";

const TaskTable = ({ projectId }) => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [newStatus, setNewStatus] = useState("pending");
  const [loading, setLoading] = useState(true);

  const fetchTasks = async () => {
    if (!projectId) return;
    try {
      const { data } = await getAllTasks(projectId);
      setTasks(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [projectId]);

  const handleCreate = async () => {
    if (!newTitle) return;
    try {
      await createTask({ title: newTitle, status: newStatus, projectId });
      setNewTitle("");
      setNewStatus("pending");
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id, currentTask) => {
    const title = prompt("Enter new task title:", currentTask.title);
    const status = prompt("Enter new status:", currentTask.status);
    if (!title || !status) return;
    try {
      await updateTask(id, { title, status });
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return;
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Task Management</h1>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Create New Task</h3>
        </div>
        <div style={{padding: '20px'}}>
          <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: '10px', marginBottom: '20px'}}>
            <input
              className="input"
              type="text"
              placeholder="Task title"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
            />
            <select 
              className="input"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue</option>
            </select>
            <button className="btn btn-primary" onClick={handleCreate}>
              Add Task
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Tasks ({tasks.length})</h3>
        </div>
        <div className="table-container">
          <table className="task-table">
            <thead>
              <tr>
                <th className="table-header">Title</th>
                <th className="table-header">Status</th>
                <th className="table-header">Created</th>
                <th className="table-header">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task._id} className="table-row">
                  <td className="table-cell">{task.title}</td>
                  <td className="table-cell">
                    <span className={`badge badge-${task.status}`}>
                      {task.status}
                    </span>
                  </td>
                  <td className="table-cell">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </td>
                  <td className="table-cell">
                    <div style={{display: 'flex', gap: '10px'}}>
                      <button 
                        className="btn btn-secondary"
                        onClick={() => handleUpdate(task._id, task)}
                      >
                        Edit
                      </button>
                      <button 
                        className="btn btn-danger"
                        onClick={() => handleDelete(task._id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {tasks.length === 0 && (
            <div style={{padding: '40px', textAlign: 'center', color: '#7f8c8d'}}>
              No tasks found for this project
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TaskTable;