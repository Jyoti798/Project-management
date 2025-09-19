import { useEffect, useState } from "react";
import { getAllProjects, createProject, updateProject, deleteProject } from "../api/projectApi";

const ProjectList = () => {
  const [projects, setProjects] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProjects = async () => {
    try {
      const { data } = await getAllProjects();
      setProjects(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleCreate = async () => {
    if (!newName) return;
    try {
      await createProject({ name: newName });
      setNewName("");
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id, currentName) => {
    const name = prompt("Enter new project name:", currentName);
    if (!name) return;
    try {
      await updateProject(id, { name });
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this project?")) return;
    try {
      await deleteProject(id);
      fetchProjects();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading projects...</div>;

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Projects Management</h1>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Create New Project</h3>
        </div>
        <div style={{padding: '20px'}}>
          <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
            <input
              className="input"
              type="text"
              placeholder="Enter project name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{flex: 1}}
            />
            <button className="btn btn-primary" onClick={handleCreate}>
              Add Project
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Projects ({projects.length})</h3>
        </div>
        <div style={{padding: '20px'}}>
          {projects.length === 0 ? (
            <p style={{textAlign: 'center', color: '#7f8c8d'}}>No projects found</p>
          ) : (
            <div className="list">
              {projects.map((project) => (
                <div key={project._id} className="list-item">
                  <div style={{flex: 1}}>
                    <h4 style={{marginBottom: '5px'}}>{project.name}</h4>
                    <small style={{color: '#7f8c8d'}}>Created: {new Date(project.createdAt).toLocaleDateString()}</small>
                  </div>
                  <div style={{display: 'flex', gap: '10px'}}>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleUpdate(project._id, project.name)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleDelete(project._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectList;