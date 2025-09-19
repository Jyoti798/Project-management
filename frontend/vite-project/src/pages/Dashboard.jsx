import { useEffect, useState } from "react";
import { getAllProjects } from "../api/projectApi";
import { getTasks } from "../api/taskApi";

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const workspaceId = localStorage.getItem("workspaceId");
      const token = localStorage.getItem("token");

      if (!workspaceId || !token) {
        setError("Please login again");
        setLoading(false);
        return;
      }

      try {
        // Fetch projects - THIS SHOULD WORK NOW
        const projectsResponse = await getAllProjects(workspaceId);
        const projectsData = projectsResponse.data || [];
        setProjects(projectsData);
        
        // Fetch tasks from the first project
        if (projectsData.length > 0) {
          try {
            const tasksResponse = await getTasks(projectsData[0]._id);
            setTasks(tasksResponse.data || []);
          } catch (taskError) {
            console.warn("Could not fetch tasks:", taskError);
            // Continue without tasks
          }
        }
        
      } catch (err) {
        console.error("Error fetching dashboard data:", err);
        setError("Failed to load dashboard data. Please check if backend is running.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleRetry = () => {
    setLoading(true);
    setError(null);
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  
  if (error) return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Dashboard</h1>
      </div>
      <div className="card">
        <div className="error-message" style={{textAlign: 'center', padding: '40px'}}>
          <h3>⚠️ Connection Issue</h3>
          <p>{error}</p>
          <p style={{fontSize: '0.9rem', color: '#7f8c8d', margin: '10px 0'}}>
            Check if your backend server is running on http://localhost:5000
          </p>
          <button className="btn btn-primary" onClick={handleRetry}>
            🔄 Retry
          </button>
        </div>
      </div>
    </div>
  );

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'completed').length;
  const overdueTasks = tasks.filter(task => task.status === 'overdue').length;
  const pendingTasks = tasks.filter(task => task.status === 'pending' || !task.status).length;

  // Get recent projects and tasks
  const recentProjects = projects.slice(0, 5);
  const recentTasks = tasks.slice(0, 5);

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">Dashboard Overview</h1>
        <span className="header-date">{new Date().toLocaleDateString('en-US', { 
          weekday: 'long', 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric' 
        })}</span>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'}}>
          <div className="stat-number">{projects.length}</div>
          <div className="stat-label">Total Projects</div>
        </div>
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)'}}>
          <div className="stat-number">{totalTasks}</div>
          <div className="stat-label">Total Tasks</div>
        </div>
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)'}}>
          <div className="stat-number">{completedTasks}</div>
          <div className="stat-label">Completed</div>
        </div>
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)'}}>
          <div className="stat-number">{pendingTasks}</div>
          <div className="stat-label">Pending</div>
        </div>
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'}}>
          <div className="stat-number">{overdueTasks}</div>
          <div className="stat-label">Overdue</div>
        </div>
        <div className="stat-card" style={{background: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'}}>
          <div className="stat-number">{recentProjects.length}</div>
          <div className="stat-label">Active Projects</div>
        </div>
      </div>

      {/* Dashboard Content Grid */}
      <div className="dashboard-grid">
        {/* Recent Projects Card */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Projects</h3>
            <span className="card-badge">{projects.length} total</span>
          </div>
          <div className="card-content">
            {recentProjects.length === 0 ? (
              <p className="no-data">No projects found</p>
            ) : (
              <ul className="list">
                {recentProjects.map(project => (
                  <li key={project._id} className="list-item">
                    <div className="item-content">
                      <h4 className="item-title">{project.name}</h4>
                      <p className="item-subtitle">
                        Created: {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="badge badge-active">Active</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Recent Tasks Card */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Recent Tasks</h3>
            <span className="card-badge">{tasks.length} total</span>
          </div>
          <div className="card-content">
            {recentTasks.length === 0 ? (
              <p className="no-data">No tasks found</p>
            ) : (
              <ul className="list">
                {recentTasks.map(task => (
                  <li key={task._id} className="list-item">
                    <div className="item-content">
                      <h4 className="item-title">{task.title}</h4>
                      <p className="item-subtitle">
                        {task.projectId ? `Project ID: ${task.projectId}` : 'No project'}
                      </p>
                    </div>
                    <span className={`badge badge-${task.status || 'pending'}`}>
                      {task.status || 'pending'}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        {/* Quick Actions Card */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">Quick Actions</h3>
          </div>
          <div className="card-content">
            <div className="quick-actions">
              <button 
                className="btn btn-primary" 
                onClick={() => window.location.href = '/projects'}
                style={{width: '100%', marginBottom: '12px'}}
              >
                ➕ Create New Project
              </button>
              <button 
                className="btn btn-success" 
                onClick={() => window.location.href = '/tasks'}
                style={{width: '100%', marginBottom: '12px'}}
              >
                ✅ Add New Task
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => window.location.href = '/workspaces'}
                style={{width: '100%', marginBottom: '12px'}}
              >
                🏢 Manage Workspaces
              </button>
              <button 
                className="btn btn-info" 
                onClick={() => window.location.href = '/settings'}
                style={{width: '100%'}}
              >
                ⚙️ Account Settings
              </button>
            </div>
          </div>
        </div>

        {/* System Status Card */}
        <div className="card">
          <div className="card-header">
            <h3 className="card-title">System Status</h3>
          </div>
          <div className="card-content">
            <div className="status-list">
              <div className="status-item">
                <span className="status-indicator online"></span>
                <span className="status-label">API Connection</span>
                <span className="status-value">Online</span>
              </div>
              <div className="status-item">
                <span className="status-indicator online"></span>
                <span className="status-label">Database</span>
                <span className="status-value">Connected</span>
              </div>
              <div className="status-item">
                <span className="status-indicator online"></span>
                <span className="status-label">Authentication</span>
                <span className="status-value">Active</span>
              </div>
              <div className="status-item">
                <span className="status-indicator online"></span>
                <span className="status-label">Last Update</span>
                <span className="status-value">{new Date().toLocaleTimeString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;