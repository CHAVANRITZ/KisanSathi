import { Home, Dashboard, ExitToApp } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.clear(); // clear token, role, etc.
    navigate("/login");
  };

  return (
    <div
      style={{
        width: "240px",
        height: "100vh",
        background: "linear-gradient(#0f766e,#0d9488)",
        color: "white",
        padding: "20px",
      }}
    >
      <h3>
        MAHARASHTRA <br /> SAMITI-BAZAR
      </h3>

      <MenuItem
        icon={<Home />}
        label="Home"
        onClick={() => navigate("/")}
      />

      <MenuItem
        icon={<Dashboard />}
        label="Dashboard"
        onClick={() => navigate("/dashboard")}
      />

      <MenuItem
        icon={<ExitToApp />}
        label="Logout"
        onClick={handleLogout}
      />
    </div>
  );
};

const MenuItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: "flex",
      alignItems: "center",
      margin: "20px 0",
      cursor: "pointer",
      padding: "5px",
      borderRadius: "5px",
      transition: "background 0.2s",
    }}
    onMouseEnter={(e) =>
      (e.currentTarget.style.background = "rgba(255,255,255,0.1)")
    }
    onMouseLeave={(e) =>
      (e.currentTarget.style.background = "transparent")
    }
  >
    {icon}
    <span style={{ marginLeft: "10px" }}>{label}</span>
  </div>
);

export default Sidebar;
