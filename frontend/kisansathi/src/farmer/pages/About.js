import "../styles/BazarSamitiWeb.css";

import bazar1 from "../../assets/images/bazar1.webp";
import bazar2 from "../../assets/images/bazar2.jpeg";
import bazar3 from "../../assets/images/bazar3.jpg";
import bazar4 from "../../assets/images/bazar4.jpeg";
import bazar5 from "../../assets/images/bazar5.jpeg";

function About() {
  return (
    <div className="about-page">
      <h1 className="page-title">About Bazar Samiti</h1>
      <p className="page-subtitle">
        Strengthening Agricultural Markets & Empowering Farmers Across India
      </p>

      <div className="zigzag-section">
        <div className="text">
          <h2>What is Bazar Samiti?</h2>
          <p>
            Bazar Samiti, also known as the Agricultural Produce Market Committee
            (APMC), is a government-regulated body established in India to organize
            and control agricultural markets.
            <br />
            It ensures transparent auctions, fair pricing, and protects farmers
            from exploitation.
          </p>
        </div>
        <div className="image">
          <img src={bazar1} alt="Bazar Samiti Market" />
        </div>
      </div>

      <div className="zigzag-section">
        <div className="text">
          <h2>Objectives of Bazar Samiti</h2>
          <ul>
            <li>Protect farmers from exploitation</li>
            <li>Ensure transparent auctions</li>
            <li>Improve market infrastructure</li>
            <li>Ensure fair pricing</li>
          </ul>
        </div>
        <div className="image">
          <img src={bazar2} alt="Farmers Market" />
        </div>
      </div>

      <div className="zigzag-section">
        <div className="text">
          <h2>Role in Indian Agriculture</h2>
          <p>
            Bazar Samitis strengthen India’s agricultural economy by ensuring
            transparency and efficient trade.
          </p>
        </div>
        <div className="image">
          <img src={bazar3} alt="Market Yard" />
        </div>
      </div>

      <div className="zigzag-section">
        <div className="text">
          <h2>Facilities & Infrastructure</h2>
          <p>
            Warehousing, grading, sanitation, auction platforms, and roads are
            provided to support farmers.
          </p>
        </div>
        <div className="image">
          <img src={bazar4} alt="Infrastructure" />
        </div>
      </div>

      <div className="zigzag-section">
        <div className="text">
          <h2>Digital Reforms & e-NAM</h2>
          <p>
            Integration with e-NAM enables online trading, digital payments, and
            wider market access.
          </p>
        </div>
        <div className="image">
          <img src={bazar5} alt="Digital Market" />
        </div>
      </div>
    </div>
  );
}

export default About;
