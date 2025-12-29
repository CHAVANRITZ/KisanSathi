import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";

const AdminDashboard = () => {
  return (
    <>
      <AdminHeader />
      <div style={{ display: "flex" }}>
        <AdminSidebar />
        <div style={{ padding: "20px" }}>
          <h2>Dashboard</h2>
          <p>Welcome, Admin 👋</p>
        </div>
      </div>
    </>
  );
};

export default AdminDashboard;
