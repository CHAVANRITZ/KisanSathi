import { useState } from "react";
import axios from "axios";

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const cleanEmail = email.trim();
    const cleanPassword = password.trim();

    if (!cleanEmail || !cleanPassword) {
      alert("Please enter email and password");
      return;
    }

    try {
      console.log("Sending login:", cleanEmail, cleanPassword);

      const res = await axios.post(
        "http://localhost:8081/api/auth/login",
        {
          email: cleanEmail,
          password: cleanPassword,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log("Login success:", res.data);

      // SAVE DATA
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // REDIRECT
      window.location.href = "/admin/dashboard";
    } catch (err) {
      console.error(
        "Login error:",
        err.response?.status,
        err.response?.data
      );
      alert("Login failed");
    }
  };

  return (
    <div style={{ maxWidth: 300, margin: "100px auto" }}>
      <h2>Admin Login</h2>

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button onClick={login}>Login</button>
    </div>
  );
};

export default AdminLogin;
