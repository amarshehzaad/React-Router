import React, { useState } from 'react';
import './App.css';

function App() {
  // 1. Setup state for email and password
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // 2. Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the page from refreshing
    console.log("Logging in with:", { email, password });
    alert(`Welcome, ${email}!`);
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Login</h2>
        
        <div className="input-group">
          <label>Email</label>
          <input 
            type="email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            placeholder="Enter your email"
            required 
          />
        </div>

        <div className="input-group">
          <label>Password</label>
          <input 
            type="password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            placeholder="Enter your password"
            required 
          />
        </div>

        <button type="submit">Sign In</button>
      </form>
    </div>
  );
}

export default App;
