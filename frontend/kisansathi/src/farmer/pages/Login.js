import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/BazarSamitiWeb.css";

function Login() {
  const navigate = useNavigate();

  const [activeTab, setActiveTab] = useState("login");

  const [username, setUsername] = useState(""); // email
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [city, setCity] = useState("");
  const [state, setState] = useState("");

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  /* ===================== LOGIN ===================== */
  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8081/api/auth/login",
        {
          email: username.trim(),
          password: password.trim(),
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      // Save auth
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Role-based redirect
      if (res.data.role === "ADMIN") {
        navigate("/admin/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err) {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  /* ===================== REGISTER ===================== */
  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    // DEMO MODE (no backend register)
    setError(
      "Registration is handled by Bazar Samiti admin. Please contact admin."
    );

    setTimeout(() => {
      setActiveTab("login");
    }, 1500);
  };

  return (
    <div className="auth-container">
      {/* ===================== TABS ===================== */}
      <div className="tab-buttons">
        <button
          className={activeTab === "register" ? "active" : ""}
          onClick={() => setActiveTab("register")}
        >
          Register
        </button>
        <button
          className={activeTab === "login" ? "active" : ""}
          onClick={() => setActiveTab("login")}
        >
          Login
        </button>
      </div>

      {/* ===================== LOGIN FORM ===================== */}
      {activeTab === "login" ? (
        <form onSubmit={handleLoginSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      ) : (
        /* ===================== REGISTER FORM ===================== */
        <form onSubmit={handleRegisterSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>City</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>State</label>
            <input
              type="text"
              value={state}
              onChange={(e) => setState(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" disabled={loading}>
            Register
          </button>

          {error && <p className="error">{error}</p>}
        </form>
      )}
    </div>
  );
}

export default Login;
