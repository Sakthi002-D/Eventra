import "../styles/Services.css";
import {
  FaRing,
  FaBirthdayCake,
  FaBuilding,
  FaMusic,
} from "react-icons/fa";

import wedding from "../assets/Services/Wedding.jpeg";
import conference from "../assets/Services/Conference.jpeg";
import birthday from "../assets/Services/Birthday.jpeg";
import concert from "../assets/Services/Concert.jpeg";


function Services() {
  return (
    <section id="services" className="services">

      <h2> Our <span>Services</span> </h2>

      <p className="service-subtitle">
        We create unforgettable moments for every special occasion.
      </p>

      <div className="service-container">

        <div className="service-card">
             <img src={wedding} alt="Wedding" />

        <div className="service-content">
            <div className="icon"><FaRing /></div>

                <h3>Wedding Planning</h3>

    <p>
      Elegant wedding planning with decoration, catering and photography.
    </p>

   <button onClick={() => alert("Contact us for more details!")}>
  Read More
</button>
  </div>
</div>

        <div className="service-card">
    <img src={birthday} alt="Birthday" />

    <div className="service-content">
         <div className="icon"><FaBirthdayCake /></div>
        <h3>Birthday Events</h3>

        <p>
            Creative birthday celebrations for kids
            and adults.
        </p>

    <button onClick={() => alert("Contact us for more details!")}>
  Read More
</button>
    </div>
</div>

       <div className="service-card">
    <img src={conference} alt="Corporate" />

    <div className="service-content">
        <div className="icon"><FaBuilding /></div>
        <h3>Corporate Events</h3>

        <p>
            Conferences, meetings and business events
            managed professionally.
        </p>

       <button onClick={() => alert("Contact us for more details!")}>
  Read More
</button>
    </div>
</div>
        
        <div className="service-card">

    <img src={concert} alt="Concert" />

    <div className="service-content">
    <div className="icon"><FaMusic /></div>
        <h3>Live Concerts</h3>

        <p>
            Music shows, DJ nights and entertainment
            events with complete support.
        </p>

       <button onClick={() => alert("Contact us for more details!")}>
  Read More
</button>
    </div>
</div>

      </div>

    </section>
  );
}

export default Services;