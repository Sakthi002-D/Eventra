import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

import "../styles/HeroSlider.css";

import hero1 from "../assets/images/hero1.png";
import hero2 from "../assets/images/hero2.png";
import hero3 from "../assets/images/hero3.png";
import hero4 from "../assets/images/hero4.png";
import hero5 from "../assets/images/hero5.png";


function HeroSlider() {
  return (
    <Swiper
      id="home"
      className="hero-slider"
      modules={[Autoplay, Pagination]}
      autoplay={{
        delay: 3500,
        disableOnInteraction: false,
      }}
      pagination={{ clickable: true }}
      loop={true}
    >
      <SwiperSlide>
        <img src={hero1} alt="Wedding Event" />

        <div className="hero-content">
          <h1>Create Unforgettable Events</h1>

          <p>
            Plan weddings, birthdays, corporate events and celebrations
            effortlessly with Eventra.
          </p>

          <button>Explore Events</button>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <img src={hero2} alt="Birthday Event" />

        <div className="hero-content">
          <h1>Celebrate Every Moment</h1>

          <p>
            From intimate gatherings to grand celebrations, we make every event
            memorable.
          </p>

          <button>Book Now</button>
        </div>
      </SwiperSlide>

      <SwiperSlide>
        <img src={hero3} alt="Corporate Event" />

        <div className="hero-content">
          <h1>Professional Event Management</h1>

          <p>
            Organize conferences, seminars and corporate events with confidence.
          </p>

          <button>Get Started</button>
        </div>
      </SwiperSlide>

      <SwiperSlide>
  <div className="hero-slide">
    <img src={hero4} alt="Wedding Event" />
    <div className="hero-content">
      <h1>Luxury Wedding Planning</h1>
      <p>Create magical wedding memories with us.</p>
    </div>
  </div>
</SwiperSlide>

<SwiperSlide>
  <div className="hero-slide">
    <img src={hero5} alt="Corporate Event" />
    <div className="hero-content">
      <h1>Premium Event Management</h1>
      <p>We organize events with perfection and creativity.</p>
    </div>
  </div>
</SwiperSlide>
    </Swiper>
  );
}

export default HeroSlider;