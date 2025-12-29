import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProductPrices from "./ProductPrices";
import "../styles/BazarSamitiWeb.css";
import home1 from "../../assets/images/home1.jpg";
import home2 from "../../assets/images/home2.webp";
import home3 from "../../assets/images/home3.jpg";
import home4 from "../../assets/images/home4.jpg";
import home5 from "../../assets/images/home5.jpeg";

const slideImages = [home1, home2, home3, home4, home5];

function Homepage() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [role, setRole] = useState(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("role");

    if (token && userRole) {
      setLoggedIn(true);
      setRole(userRole);
    }
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slideImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="homepage">
      {/* Slideshow */}
      <div className="slideshow">
        {slideImages.map((img, index) => (
          <img
            key={index}
            src={img}
            alt="Bazar Samiti"
            style={{
              opacity: index === currentSlide ? 1 : 0,
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              borderRadius: "15px",
              transition: "opacity 1s ease-in-out",
            }}
          />
        ))}
      </div>

      {/* Welcome Section */}
      <div className="welcome-section">
        <h1>Welcome to Bazar Samiti</h1>
        <p>Your trusted agricultural marketplace for fair trade.</p>
      </div>

      {/* Conditional Content */}
      {!loggedIn && (
        <div className="login-section">
          <p className="login-msg">
            🔐 Login to view dashboard and product prices.
          </p>

          <div className="login-buttons">
            <button
              className="login-btn"
              onClick={() => navigate("/login")}
            >
              Login
            </button>
          </div>
        </div>
      )}

      {loggedIn && role === "FARMER" && (
        <ProductPrices />
      )}

      {loggedIn && role === "ADMIN" && (
        <div className="login-section">
          <button
            className="login-btn"
            onClick={() => navigate("/admin/dashboard")}
          >
            Go to Admin Dashboard
          </button>
        </div>
      )}
    </div>
  );
}

export default Homepage;
