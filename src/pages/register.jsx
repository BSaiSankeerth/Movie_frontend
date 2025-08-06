import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import '../css/register.css';
import '../css/login.css'

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const registerUser = async (e) => {
    e.preventDefault(); // Prevents page reload
    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        username,
        password,
      });

      alert("Registration successful. Please login.");
      navigate("/login");
    } catch (err) {
      // Access the specific error message from the backend
      alert("Registration failed: " + (err.response?.data?.error || "An unknown error occurred"));
    }
  };

  return (
    <div className="register-container">
      <h2>REGISTRATION</h2>
      <form onSubmit={registerUser}>
        <label>
          Username:
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <br />
        <label>
          Password:
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}

export default Register;