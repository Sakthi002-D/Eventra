import { FaFacebookF, FaInstagram, FaLinkedin, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">

<div className="footer-content">

        <div className="footer-logo">
          <h2>Eventra</h2>
          <p>
            Creating unforgettable memories through beautifully planned events.
            Weddings, birthdays, corporate events and more.
          </p>
        </div>

    <div className="footer-links">
          <h3>Quick Links</h3>

          <ul>
            <li><a herf="#">Home</a></li>
            <li><a herf="#">Services</a></li>
            <li><a herf="#">Gallery</a></li>
            <li><a herf="#">Contact</a></li>
          </ul>
        </div>

        <div className="footer-social">
          <h3>Follow US</h3>
        <div className="social-icons">
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaTwitter/></a>
        </div>
    </div>

 </div>

<hr />

<p className="copyright">
    © 2026 Eventra. All Rights Reserved.
</p>

</footer>
  );
}

export default Footer;