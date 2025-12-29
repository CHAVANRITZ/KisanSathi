const AdminHeader = () => {
  const logout = () => {
    localStorage.clear();
    window.location.href = "/admin/login";
  };

  return (
    <div style={styles.header}>
      <h3>KisanSathi – Admin Panel</h3>
      <button onClick={logout} style={styles.btn}>Logout</button>
    </div>
  );
};

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#2e7d32",
    color: "#fff",
  },
  btn: {
    background: "#fff",
    color: "#2e7d32",
    border: "none",
    padding: "6px 12px",
    cursor: "pointer",
  },
};

export default AdminHeader;
