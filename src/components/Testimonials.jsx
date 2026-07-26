import "../styles/Testimonials.css";
import { FaStar } from "react-icons/fa";


function Testimonials() {

    const testimonials  = [
        {
            name: "Soniya",
            role: "Bride",
            review: "Events made our wedding unforgettable. The decorations and planning were absolutely perferct.",
        },
        {
            name: "Sundhar",
            role: "Birthday Client",
            review: "The team was very professionals, Everything was organized on time and exceeded our expectations.",
        },
        {
            name: "Kowsi",
            role: "Corporate Client",
            review: "Excellent event management service, Highly recommended for corporate events and conference.",
        },
    ];
  return (
    <section id="testimonials" className="testimonials">

      <h2>
        Client <span>Testimonials</span>
      </h2>

      <p className="testimonial-subtitle">
        What our happy clients say about us.
      </p>

      <div className="testimonial-container">
        {testimonials.map((item, index) => (
            <div className="testimonial-card" key={index}>
                <div className="stars">
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                </div>  

                <p>"{item.review}"</p>    


                <div className="client">
                    <div className="avatar">
                    {item.name.charAt(0)}
                    </div>    

                    <div>
                        <h4>{item.name}</h4>
                        <span>{item.role}</span>
                    </div>
                </div>          
            </div>
        ))}

      </div>

    </section>
  );
}

export default Testimonials;