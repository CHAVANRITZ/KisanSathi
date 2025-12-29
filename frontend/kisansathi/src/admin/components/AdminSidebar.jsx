import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <div style={styles.sidebar}>
      <Link to="/admin/dashboard">Dashboard</Link>
      <Link to="/admin/markets">Manage Markets</Link>
      <Link to="/admin/crops">Manage Crops</Link>
      <Link to="/admin/prices">Manage Prices</Link>
    </div>
  );
};

const styles = {
  sidebar: {
    width: "200px",
    padding: "20px",
    background: "#f5f5f5",
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
};

export default AdminSidebar;
