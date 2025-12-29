import "../styles/BazarSamitiWeb.css";


function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Bazar Samiti. All Rights Reserved.</p>
      <p>Contact: info@bazarsamiti.gov.in | +91 98765 43210</p>
    </footer>
  );
}

export default Footer;
