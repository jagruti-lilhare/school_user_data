import React, { useState } from "react";
import users from "../data/users.json";
import "../login.css";


const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    // Basic validation
    if (!email.includes("@")) return setError("Invalid email format");
    if (!password) return setError("Password cannot be empty");

    // Find user
    const user = users.find(u => u.email === email);
    if (!user) return setError("User not found");

    // Decode base64 and compare
    const decodedPass = atob(user.password);
    if (decodedPass !== password) return setError("Incorrect password");

    onLogin(user); // pass user to App.js
  };

  return (
    <div className="login-container">
      <h2>School User Login</h2>
      <input type="text" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={handleLogin}>Login</button>
      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
};

export default Login;
