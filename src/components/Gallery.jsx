import "../styles/Gallery.css";

import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";
import hero3 from "../assets/images/hero3.png";
import hero4 from "../assets/images/hero4.png";
import hero5 from "../assets/images/hero5.png";

function Gallery() {
  return (
    <section id="gallery" className="gallery">

      <h2>Our <span>Gallery</span></h2>

      <p>
       Take a look at some of our memorable events and celebrations.
      </p>

<div className="gallery-grid">

    <div className="gallery-card">
            <img src={hero1} alt="Wedding" />
        <div className="overlay">
            <h3>Wedding Event</h3>
        </div>
    </div>


    <div className="gallery-card">
        <img src={hero2} alt="Birthday" />
       <div className="overlay">
        <h3>Birthday Party</h3>
       </div>
    </div>
        
    
    <div className="gallery-card">
        <img src={hero3} alt="Corporate" />
      <div className="overlay">
        <h3>Corporate Event</h3>
      </div>
    </div> 

    <div className="gallery-card">
        <img src={hero4} alt="Conference" />
      <div className="overlay">
        <h3>Conference Meet</h3>
      </div>
    </div>
        
    <div className="gallery-card">
        <img src={hero5} alt="Reception" />
     <div className="overlay">
        <h3> Reception Decoration</h3>
     </div>
    </div>

</div>
    </section>
  );
}

export default Gallery;