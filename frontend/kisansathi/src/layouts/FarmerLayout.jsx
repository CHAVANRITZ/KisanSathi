import { Outlet } from "react-router-dom";
import Header from "../farmer/components/Header";
import Footer from "../farmer/components/Footer";

function FarmerLayout() {
  return (
    <>
      <Header />
      <main style={{ minHeight: "70vh" }}>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}

export default FarmerLayout;
