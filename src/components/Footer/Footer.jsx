import React from "react";
import "./Footer.css";
import FooterContact from "./footer-contact-section/FooterContact";
import FooterNewsletter from "./footer-newsletter-section/FooterNewsletter";

const Footer = () => {
  return (
    <footer className="footer-section">
      <FooterContact />
      <FooterNewsletter />
    </footer>
  );
};

export default Footer;
