import { useEffect, useState } from "react";
import { getProfile } from "../api/authApi";
import { updateUser } from "../api/userApi"; // Correct import

const Settings = () => {
  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoadingProfile, setIsLoadingProfile] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const { data } = await getProfile();
        setUser(data);
        setFormData({
          name: data.name || "",
          email: data.email || ""
        });
      } catch (error) {
        console.error("Error fetching profile:", error);
        setMessage("Failed to load profile");
      } finally {
        setIsLoadingProfile(false);
      }
    };
    fetchUser();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    
    try {
      await updateUser(user._id, formData);
      setMessage("Profile updated successfully!");
      
      // Update local user data
      setUser({ ...user, ...formData });
      
    } catch (error) {
      console.error("Update error:", error);
      setMessage(error.response?.data?.message || "Update failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isLoadingProfile) {
    return (
      <div className="main-content">
        <div className="header">
          <h1 className="header-title">Settings</h1>
        </div>
        <div className="loading">Loading profile...</div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="main-content">
        <div className="header">
          <h1 className="header-title">Settings</h1>
        </div>
        <div className="error-message">Failed to load user profile</div>
      </div>
    );
  }

  return (
    <div className="main-content">
      <div className="header">
        <h1 className="header-title">User Settings</h1>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Profile Information</h3>
        </div>
        <div style={{ padding: '20px' }}>
          <form onSubmit={handleUpdate}>
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#2c3e50' }}>
                Full Name
              </label>
              <input
                className="input"
                name="name"
                value={formData.name || ""}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>
            
            <div className="form-group">
              <label style={{ display: 'block', marginBottom: '8px', fontWeight: '500', color: '#2c3e50' }}>
                Email Address
              </label>
              <input
                className="input"
                name="email"
                type="email"
                value={formData.email || ""}
                onChange={handleChange}
                placeholder="Enter your email address"
                required
              />
            </div>

            {message && (
              <div 
                className={message.includes('success') ? 'success-message' : 'error-message'} 
                style={{ margin: '15px 0' }}
              >
                {message}
              </div>
            )}

            <button 
              className="btn btn-primary" 
              type="submit"
              disabled={loading}
              style={{ marginTop: '10px' }}
            >
              {loading ? "Updating..." : "Update Profile"}
            </button>
          </form>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Account Details</h3>
        </div>
        <div style={{ padding: '20px' }}>
          <div className="account-info">
            <div className="info-item">
              <span className="info-label">User ID:</span>
              <span className="info-value">{user._id}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Member since:</span>
              <span className="info-value">
                {new Date(user.createdAt || Date.now()).toLocaleDateString()}
              </span>
            </div>
            <div className="info-item">
              <span className="info-label">Last updated:</span>
              <span className="info-value">
                {new Date(user.updatedAt || Date.now()).toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">Danger Zone</h3>
        </div>
        <div style={{ padding: '20px' }}>
          <div className="danger-zone">
            <p style={{ color: '#e74c3c', marginBottom: '15px' }}>
              <strong>Warning:</strong> These actions are irreversible.
            </p>
            <button 
              className="btn btn-danger"
              onClick={() => alert('Delete account functionality would go here')}
              style={{ marginRight: '10px' }}
            >
              Delete Account
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => alert('Export data functionality would go here')}
            >
              Export Data
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;