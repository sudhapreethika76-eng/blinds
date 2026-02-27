import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/a1.jpg';




function About() {
  return (
    <>
    
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: '#f27c71'}}
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              style={{ width: '45px', height: '45px', borderRadius: '10px' }}
            />
         HAVEN
          </Link>

          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-1">
                <Link to="/" className="nav-link text-white">Home</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/products" className="nav-link text-white">Collections</Link>
              </li>

<li className="nav-item mx-1">
                <Link to="/gallery" className="nav-link text-white">Gallery</Link>
              </li>

              <li className="nav-item mx-1">
                <Link to="/about" className="nav-link text-white">Info</Link>
              </li>
              <li className="nav-item mx-1">
                <Link to="/contact" className="nav-link text-white">Get in touch</Link>
              </li>
            
          
        

      

      {/* Search Bar */}
        <li className="nav-item mx-2 mb-3 px-2">
          <form className="d-flex" role="search">
            <input
              className="form-control"
              type="search"
              placeholder="Search..."
              aria-label="Search"
            />
           
          </form>
        </li>

        
        {/* Login Button */}
        <li className="nav-item mx-2">
          <Link
            to="/login"
            className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
          >
            Login
          </Link>
        </li>
      </ul>
    </div>
  </div>
</nav>
      

      
    

<h4 className="mt-3">About HAVEN</h4>


<section class="who-section">

  <div class="who-container">

    <div class="who-left">
      <h2 class="who-title">Who We Are</h2>

      <p class="who-intro">
        We are creators of refined window experiences — blending fabric,
        craftsmanship, and thoughtful design to bring harmony into every space.
      </p>

      <p>
        Our journey began with a simple idea: curtains and blinds should not
        just cover windows, they should shape the atmosphere of a room.
        Every fold, texture, and stitch is carefully chosen to deliver both
        beauty and functionality.
      </p>

      <p>
        From contemporary homes to classic interiors, we design solutions that
        balance light, privacy, and elegance — tailored to reflect your style.
      </p>

      <div class="who-sign">
        <span>Crafted with Care</span>
      </div>
    </div>

    <div class="who-right">
      <div class="who-highlight">
        <h3>Our Philosophy</h3>
        <p>
          Thoughtful materials. Precise tailoring. Timeless aesthetics.
          We believe true design lives in the details.
        </p>
      </div>

      <div class="who-stats">
        <div>
          <h4>Premium</h4>
          <p>Fabrics</p>
        </div>
        <div>
          <h4>Custom</h4>
          <p>Tailoring</p>
        </div>
       
      </div>
    </div>

  </div>

</section>

<section class="about-values">

  <h2>Why Choose Us</h2>

  <div class="values-grid">

    <div class="value-box">
      <h3>Custom Tailoring</h3>
      <p>Every curtain is made-to-measure for a perfect fit and elegant fall.</p>
    </div>

    <div class="value-box">
      <h3>Premium Fabrics</h3>
      <p>We source high-quality materials designed for durability and comfort.</p>
    </div>

    <div class="value-box">
      <h3>Design Expertise</h3>
      <p>Our team helps you select styles that complement your interiors.</p>
    </div>

    <div class="value-box">
      <h3>Lasting Quality</h3>
      <p>Craftsmanship that ensures your window treatments remain timeless.</p>
    </div>

  </div>

</section>


<section class="about-cta">
  <h2>Let’s Transform Your Space</h2>
  <p>
    Discover curtains and blinds designed to reflect your personality and
    elevate your living experience.
  </p>
  <Link
            to="/Products"
            className="btn btn-primary"
          >
            Explore our collection
          </Link>
</section>
















      



<section class="cb-section">
  <h1 class="cb-title">Style Your Windows</h1>
  <p class="cb-subtitle">
    Discover elegant curtains and modern blinds crafted to bring comfort,
    privacy, and timeless beauty to your space.
  </p>

  <div class="cb-container">

    <div class="cb-card">
      <h2>Sheer Curtains</h2>
      <p>
        Soft and lightweight fabrics that allow natural light to flow gently
        while adding grace and elegance to your interiors.
      </p>
    </div>

    <div class="cb-card">
      <h2>Blackout Curtains</h2>
      <p>
        Perfect for bedrooms, these curtains block sunlight completely and
        ensure privacy, comfort, and better sleep.
      </p>
    </div>

    <div class="cb-card">
      <h2>Roller Blinds</h2>
      <p>
        Minimal and modern window solutions designed for smooth operation and
        a clean contemporary look.
      </p>
    </div>

    <div class="cb-card">
      <h2>Roman Blinds</h2>
      <p>
        Elegant fabric folds that combine the softness of curtains with the
        practicality of blinds.
      </p>
    </div>

    <div class="cb-card">
      <h2>Wooden Blinds</h2>
      <p>
        Classic textures that add warmth and richness while offering precise
        light control.
      </p>
    </div>

    <div class="cb-card">
      <h2>Custom Designs</h2>
      <p>
        Choose your fabric, color, and size. We tailor every curtain to match
        your window perfectly.
      </p>
    </div>

  </div>
</section>









  


<section class="hero-section">
  

    <div class="services">
      <h2>Our Services</h2>
      <p>Bring your dream interiors to life with our premium curtains & blinds solutions.</p>

      <div class="service-cards">
        <div class="card">
          <h3>Custom Curtains</h3>
          <p>Choose fabrics, colors, and styles tailored to your home.</p>
        </div>
        <div class="card">
          <h3>Blinds & Shades</h3>
          <p>Modern and traditional blinds designed for comfort and style.</p>
        </div>
        <div class="card">
          <h3>Interior Styling</h3>
          <p>Expert guidance to perfectly match your windows with your room.</p>
        </div>
      </div>
    </div>

    
  
</section>





















<footer>
  <div class="container py-5">
    <div class="row">

      <div class="col-md-4 mb-4">
        <h5>About Us</h5>
        <p>Family-run curtains & blinds shop providing premium quality products for your home since 2015.</p>
      </div>

      
      <div class="col-md-4 mb-4">
        <h5>Quick Links</h5>
        <ul class="list-unstyled">
          <li><a href="#">Home</a></li>
          <li><a href="#">Products</a></li>
          <li><a href="#">About Us</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </div>


      <div class="col-md-4 mb-4">
        <h5>Contact Us</h5>
        <p>Email: Havenshop@.com</p>
        <p>Phone: +91 9842365882</p>
        <div class="social-icons mt-2">
          <a href="#"><i class="fab fa-facebook-f"></i></a>
          <a href="#"><i class="fab fa-instagram"></i></a>
          <a href="#"><i class="fab fa-twitter"></i></a>
        </div>
      </div>

    </div>

    
    <div class="text-center mt-4">
      <p>&copy; 2026 Curtains & Blinds Shop. All Rights Reserved.</p>
    </div>
  </div>
</footer>
















</>

  );
}

export default About;
