import "../styles/WhyChoose.css";
import {
  FaAward,
  FaUsers,
  FaClock,
  FaHandshake,
} from "react-icons/fa";

function WhyChoose() {
  return (
    <section className="why-choose">
      <div className="section-title">
        <h4>WHY CHOOSE US</h4>
        <h2>Why Eventra?</h2>
      </div>

      <div className="why-container">

        <div className="why-card">
          <FaAward className="why-icon" />
          <h3>Premium Quality</h3>
          <p>Luxury decorations with attention to every detail.</p>
        </div>

        <div className="why-card">
          <FaUsers className="why-icon" />
          <h3>Expert Team</h3>
          <p>Experienced planners who make every event memorable.</p>
        </div>

        <div className="why-card">
          <FaClock className="why-icon" />
          <h3>On-Time Delivery</h3>
          <p>Every event is completed on schedule without compromise.</p>
        </div>

        <div className="why-card">
          <FaHandshake className="why-icon" />
          <h3>Trusted Service</h3>
          <p>Thousands of happy clients trust Eventra for celebrations.</p>
        </div>

      </div>
    </section>
  );
}

export default WhyChoose;