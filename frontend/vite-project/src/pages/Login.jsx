import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api/authApi";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const { data } = await login(formData);
      localStorage.setItem("token", data.token);
      localStorage.setItem("workspaceId", data.workspaceId);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome Back</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              className="input"
              name="email"
              type="email"
              placeholder="Email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <input
              className="input"
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          {error && <div className="error-message">{error}</div>}
          <button 
            className="btn btn-primary" 
            type="submit" 
            disabled={loading}
            style={{width: '100%', marginTop: '20px'}}
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
        <p style={{textAlign: 'center', marginTop: '20px', color: '#7f8c8d'}}>
          Don't have an account? <a href="/register" style={{color: '#3498db'}}>Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Login;