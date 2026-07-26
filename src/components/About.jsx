import "../styles/About.css";
import aboutImg from "../assets/images/about1.jpeg";

function About() {
    return(
        <section className="about" id="about">
            <div className="about-container">

             <div className="about-image">
          <img src={aboutImg} alt="About Eventra" />
        </div>

        <div className="about-content">
          <h4>ABOUT EVENTRA</h4>

          <h2>
            Creating Beautiful Events
            <span> Since 2018</span>
          </h2>

          <p>
            Eventra is a professional event management company specializing in
            weddings, birthday celebrations, corporate events, concerts and
            private parties.
          </p>

          <p>
            Our experienced team transforms every occasion into an unforgettable
            experience with creative decorations, premium planning and flawless
            execution.
          </p>

          <a href="#contact" className="about-btn">
            Know More
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;