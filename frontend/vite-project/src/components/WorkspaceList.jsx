import { useEffect, useState } from "react";
import { getAllWorkspaces, createWorkspace, updateWorkspace, deleteWorkspace } from "../api/workspaceApi";

const WorkspaceList = () => {
  const [workspaces, setWorkspaces] = useState([]);
  const [newName, setNewName] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchWorkspaces = async () => {
    try {
      const { data } = await getAllWorkspaces();
      setWorkspaces(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  const handleCreate = async () => {
    if (!newName) return;
    try {
      await createWorkspace({ name: newName });
      setNewName("");
      fetchWorkspaces();
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = async (id, currentName) => {
    const name = prompt("Enter new workspace name:", currentName);
    if (!name) return;
    try {
      await updateWorkspace(id, { name });
      fetchWorkspaces();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this workspace?")) return;
    try {
      await deleteWorkspace(id);
      fetchWorkspaces();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div className="loading">Loading workspaces...</div>;

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Workspace Management</h1>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Create New Workspace</h3>
        </div>
        <div style={{padding: '20px'}}>
          <div style={{display: 'flex', gap: '10px', marginBottom: '20px'}}>
            <input
              className="input"
              type="text"
              placeholder="Enter workspace name"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              style={{flex: 1}}
            />
            <button className="btn btn-primary" onClick={handleCreate}>
              Add Workspace
            </button>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">All Workspaces ({workspaces.length})</h3>
        </div>
        <div style={{padding: '20px'}}>
          {workspaces.length === 0 ? (
            <p style={{textAlign: 'center', color: '#7f8c8d'}}>No workspaces found</p>
          ) : (
            <div className="list">
              {workspaces.map((workspace) => (
                <div key={workspace._id} className="list-item">
                  <div style={{flex: 1}}>
                    <h4 style={{marginBottom: '5px'}}>{workspace.name}</h4>
                    <small style={{color: '#7f8c8d'}}>
                      Created: {new Date(workspace.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <div style={{display: 'flex', gap: '10px'}}>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => handleUpdate(workspace._id, workspace.name)}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger" 
                      onClick={() => handleDelete(workspace._id)}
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

export default WorkspaceList;