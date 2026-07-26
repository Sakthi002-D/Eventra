import Navbar from "../components/Navbar";
import HeroSlider from "../components/HeroSlider";
import About from "../components/About";
import Services from "../components/Services";
import Gallery from "../components/Gallery";
import Testimonials from "../components/Testimonials";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import Stats from "../components/Stats";
import WhyChoose from "../components/WhyChoose";

function Home() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <About />
      <Stats />
      <WhyChoose />
      <Services />      
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />


    </>
  );
}

export default Home;