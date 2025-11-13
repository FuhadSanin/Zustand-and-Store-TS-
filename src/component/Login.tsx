import { useState } from "react";
import { useUserStore } from "../store";

export const Login = () => {
  const {login, is_authenticated, logout} = useUserStore();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    login(username, password);
  };

  const handleLogout = () => {
    setUsername("");
    setPassword("");
    logout();
  }

  return (
    <div>
      <h1>Login Component</h1>

      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      { is_authenticated ?
        <button onClick={handleLogout}>Logout</button>
        : <button onClick={handleLogin}>Login</button>
      }
    </div>
  );
};