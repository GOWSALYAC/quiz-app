import { useState } from "react";

function Login({ setUser }) {
  const [name, setName] = useState("");

  const handleLogin = () => {
    if (!name) return;
    localStorage.setItem("user", name);
    setUser(name);
  };

  return (
    <div className="card">
      <h2>Login</h2>
      <input
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleLogin}>Start Quiz 🚀</button>
    </div>
  );
}

export default Login;