import React from "react";
import Login from "./Login";

const Home = () => {
  const token = localStorage.getItem("token");
  
  // If user is already logged in, redirect to dashboard
  if (token) {
    window.location.href = "/dashboard";
    return null;
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2 className="auth-title">Welcome to Project Manager</h2>
        <p style={{textAlign: 'center', marginBottom: '30px', color: '#7f8c8d'}}>
          Manage your projects and tasks efficiently
        </p>
        
        {/* Login form */}
        <Login />
        
        <p style={{textAlign: 'center', marginTop: '20px', color: '#7f8c8d'}}>
          Don't have an account? <a href="/register" style={{color: '#3498db'}}>Sign up</a>
        </p>
      </div>
    </div>
  );
};

export default Home;