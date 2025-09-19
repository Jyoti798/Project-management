import React, { useEffect, useState } from "react";
import { getWorkspaces, createWorkspace, updateWorkspace, deleteWorkspace } from "../api/workspaceApi";
import useAuth from "../hooks/useAuth";

export default function Workspace() {
  const { token } = useAuth();
  const [workspaces, setWorkspaces] = useState([]);
  const [newName, setNewName] = useState("");

  const fetchWorkspaces = async () => {
    const data = await getWorkspaces(token);
    setWorkspaces(data);
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleCreate = async () => {
    if (!newName) return;
    await createWorkspace(newName, token);
    setNewName("");
    fetchWorkspaces();
  };

  const handleUpdate = async (id) => {
    const name = prompt("Enter new workspace name:");
    if (!name) return;
    await updateWorkspace(id, name, token);
    fetchWorkspaces();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this workspace?")) {
      await deleteWorkspace(id, token);
      fetchWorkspaces();
    }
  };

  return (
    <div className="workspace-page">
      <h2>Workspaces</h2>
      <input className="workspace-input" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="New Workspace" />
      <button className="workspace-btn" onClick={handleCreate}>Add Workspace</button>
      <ul className="workspace-list">
        {workspaces.map((ws) => (
          <li key={ws._id} className="workspace-item">
            {ws.name} 
            <button className="workspace-update" onClick={() => handleUpdate(ws._id)}>Edit</button>
            <button className="workspace-delete" onClick={() => handleDelete(ws._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
