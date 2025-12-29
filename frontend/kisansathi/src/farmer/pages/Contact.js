import React from "react";
import "../styles/BazarSamitiWeb.css";


function Contact() {
  return (
    <div className="contact-page">
      {/* Header */}
      <div className="contact-header">
        <h1>Contact Us</h1>
        <p>We’re here to help farmers, traders, and customers.</p>
      </div>

      {/* Content */}
      <div className="contact-container">
        {/* Contact Info */}
        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p>
            📍 <strong>Bazar Samiti Office</strong><br />
            Main Market Yard, Nashik, Maharashtra
          </p>

          <p>
            📞 <strong>Phone:</strong> +91 7021002256
          </p>

          <p>
            📧 <strong>Email:</strong> support@bazarsamiti.com
          </p>

          <p>
            ⏰ <strong>Working Hours:</strong><br />
            Monday – Saturday: 9:00 AM – 6:00 PM
          </p>
        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <h2>Send Us a Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <input type="text" placeholder="Subject" />
            <textarea placeholder="Your Message" rows="5" required />

            <button type="submit">Send Message</button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Contact;
