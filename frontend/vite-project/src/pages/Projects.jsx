import React, { useEffect, useState } from "react";
import { getAllProjects, createProject, updateProject, deleteProject } from "../api/projectApi";
import useAuth from "../hooks/useAuth";

export default function Projects({ workspaceId }) {
  const { token } = useAuth();
  const [projects, setProjects] = useState([]);
  const [newName, setNewName] = useState("");

  const fetchProjects = async () => {
    try {
      const { data } = await getAllProjects(workspaceId); // pass workspaceId
      setProjects(data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    }
  };

  useEffect(() => {
    if (workspaceId) fetchProjects();
  }, [workspaceId]);

  const handleCreate = async () => {
    if (!newName) return;
    try {
      await createProject({ name: newName, workspace: workspaceId });
      setNewName("");
      fetchProjects();
    } catch (err) {
      console.error("Failed to create project:", err);
    }
  };

  const handleUpdate = async (id) => {
    const name = prompt("Enter new project name:");
    if (!name) return;
    try {
      await updateProject(id, { name });
      fetchProjects();
    } catch (err) {
      console.error("Failed to update project:", err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      fetchProjects();
    } catch (err) {
      console.error("Failed to delete project:", err);
    }
  };

  return (
    <div className="project-page">
      <h2>Projects</h2>
      <input
        className="project-input"
        value={newName}
        onChange={(e) => setNewName(e.target.value)}
        placeholder="New Project"
      />
      <button className="project-btn" onClick={handleCreate}>
        Add Project
      </button>
      <ul className="project-list">
        {projects.map((proj) => (
          <li key={proj._id} className="project-item">
            {proj.name}
            <button className="project-update" onClick={() => handleUpdate(proj._id)}>
              Edit
            </button>
            <button className="project-delete" onClick={() => handleDelete(proj._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
