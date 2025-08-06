// import '../css/login.css'
import React, { useState } from 'react';
import '../css/login.css' // Import useState if you're using it for username/password

const Login = () => {
  const [username, setUsername] = useState(''); // Assuming you have state for these
  const [password, setPassword] = useState('');

  const handleLogin = async (e) => { // Add 'e' for event if this is called from a form submit
    e.preventDefault(); // Prevent default form submission if it's a form

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await response.json();

      if (response.ok) {
        // Store the token
        localStorage.setItem('token', data.token);
        // Redirect to the home page or dashboard
        window.location.href = '/';
      } else {
        // Handle login error
        alert(data.error); // Consider a more user-friendly modal than alert()
      }
    } catch (error) {
      console.error("Login failed:", error);
      alert("An error occurred during login. Please try again.");
    }
  };

  return (
    <div className="login-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}> {/* Attach handleLogin to form submission */}
        <div>
          <label htmlFor="username">Username:</label>
          <input
            type="text"
            id="username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </div>
        <div>
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login; // Now 'Login' is defined and can be exported