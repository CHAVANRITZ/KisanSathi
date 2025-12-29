import { NavLink } from "react-router-dom";
import "../styles/BazarSamitiWeb.css";
import logo from "../../assets/logo.jpg";


function Header() {
  return (
    <header className="header-container">
      {/* Logo + Heading above the nav links */}
      <div className="header-top">
        <img src={logo} alt="Bazar Samiti Logo" className="nav-logo" />
        <h1 className="nav-title">Bazar Samiti Nashik</h1>
         <div className="header-spacer"></div> {/* empty div to balance flex */}
      </div>

      {/* Navigation Links */}
      <nav className="navbar">
        <NavLink to="/" className="nav-link">Home</NavLink>
        <NavLink to="/about" className="nav-link">About</NavLink>
        {/* <NavLink to="/contact" className="nav-link">Contact</NavLink> */}
        <NavLink to="/login" className="nav-link">Register/Login</NavLink>
      </nav>
    </header>
  );
}

export default Header;
