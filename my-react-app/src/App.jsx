import "./index.css";

import Navbar from "./components/Navbar/Navbar";
import Home from "./components/Home/Home";
import Services from "./components/Services/Services";
import Products from "./components/Products/Products";
// import CTA from "./components/CTA/CTA";
import WhyUs from "./components/WhyUs/WhyUs";
import FAQ from "./components/FAQ/FAQ";
import Testimonials from "./components/Testimonials/Testimonials";
import Blogs from "./components/Blogs/Blogs";
import Contact from "./components/Contact/Contact";
import Map from "./components/Map/Map";
import Footer from "./components/Footer/Footer";

function App() {
  return (
    <>
      <Navbar />
      
      {/* Home Section with id="home" */}
      <section id="home">
        <Home />
      </section>
      
      <section id="services">
        <Services />
      </section>
      
      <section id="products">
        <Products />
      </section>
      
      {/* <CTA /> */}
      
      <section id="about">
        <WhyUs />
      </section>
      
      <section id="faq">
        <FAQ />
      </section>
      
      <Testimonials />
      
      <section id="blog">
        <Blogs />
      </section>
       <Map />
      
      <section id="contact">
        <Contact />
      </section>
      
     
      <Footer />
    </>
  );
}

export default App;