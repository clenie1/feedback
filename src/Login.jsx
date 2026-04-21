import React, { useState } from 'react';
import './App.css'; 

function Login({ setUser }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    
    if (credentials.email === "admin@test.com" && credentials.password === "1234") {
      setUser({ email: credentials.email, role: 'admin' });
    } else {
      setError("Invalid Email or Password!");
    }
  };

  return (
    <div className="container-fluid login-container">
      <div className="card login-card">
        <header className="header">
          <h2 className="text-blue">System Login</h2>
          <p>Please enter your credentials to continue</p>
        </header>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleLogin} className="form-group">
          <div className="input-block">
            <label>Email Address</label>
            <input 
              type="email" 
              name="email" 
              placeholder="example@school.com"
              value={credentials.email}
              onChange={handleChange} 
              required 
              className="input-field"
            />
          </div>

          <div className="input-block">
            <label>Password</label>
            <input 
              type="password" 
              name="password" 
              placeholder="••••••••"
              value={credentials.password}
              onChange={handleChange} 
              required 
              className="input-field"
            />
          </div>

          <button type="submit" className="btn-submit">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;