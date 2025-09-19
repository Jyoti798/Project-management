import { Link, useNavigate, useLocation } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!token) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <div className="sidebar">
      <div className="sidebar-brand">
        <h2>Project Manager</h2>
      </div>
      <ul className="sidebar-nav">
        <li className={`sidebar-nav-item ${isActive('/dashboard') ? 'active' : ''}`}>
          <Link className="sidebar-link" to="/dashboard">
            📊 Dashboard
          </Link>
        </li>
        <li className={`sidebar-nav-item ${isActive('/projects') ? 'active' : ''}`}>
          <Link className="sidebar-link" to="/projects">
            📋 Projects
          </Link>
        </li>
        <li className={`sidebar-nav-item ${isActive('/tasks') ? 'active' : ''}`}>
          <Link className="sidebar-link" to="/tasks">
            ✅ Tasks
          </Link>
        </li>
        <li className={`sidebar-nav-item ${isActive('/workspaces') ? 'active' : ''}`}>
          <Link className="sidebar-link" to="/workspaces">
            🏢 Workspaces
          </Link>
        </li>
        <li className={`sidebar-nav-item ${isActive('/settings') ? 'active' : ''}`}>
          <Link className="sidebar-link" to="/settings">
            ⚙️ Settings
          </Link>
        </li>
        <li className="sidebar-nav-item">
          <button className="sidebar-link" onClick={handleLogout} style={{background: 'none', border: 'none', color: 'white', cursor: 'pointer'}}>
            🚪 Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;