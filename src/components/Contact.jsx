import { FaPhoneAlt, 
         FaEnvelope, 
         FaMapMarkerAlt } from "react-icons/fa";
import "../styles/Contact.css";

function Contact() {
  return (
    <section id="contact" className="contact">

        <div className="contact-contact">

           <div className="contact-info">
            <h2>Contact <span>Us</span></h2>
            <p>
            We'd love to hear from you! Contact us for weddings,
            birthdays, corporate events, and more.
            </p>

            <div className="info">
                <FaPhoneAlt />
                <span>+91 98765 43210</span>
            </div>

            <div className="info">
                 <FaEnvelope />
                 <span>contact@eventra.com</span>
            </div>

            <div className="info">
                <FaMapMarkerAlt />
                <span>Chenni, Tamil Nadu</span>
            </div>
           </div>

        <form className="contact-form">
            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Your Email" />
            <textarea 
            rows="6"
            placeholder="Your Message">
            </textarea>
            <button type="submit">Send Message</button>
        </form>
        </div>

    </section>
  );
}

export default Contact;