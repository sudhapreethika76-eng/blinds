import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/g1.avif';




function Contact() {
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
      

      
    
<section class="contact-section">
  <div class="contact-container">

    <h1 class="contact-title">Get in Touch</h1>
    <p class="contact-subtitle">
      Have a question or want to customize your curtains? Reach out to us.
    </p>

    <div class="contact-wrapper">

      
      <div class="contact-info">
        <h2>Our Haven</h2>
        <p>Salem, Tamil Nadu, India</p>

        <h2>Call Us</h2>
        <p>+91 9842365882</p>

        <h2>Email</h2>
        <p>haven@.com</p>
      </div>

    
      <form class="contact-form">
        <label for="name">Name</label>
        <input type="text" id="name" placeholder="Your Name"/>

        <label for="email">Email</label>
        <input type="email" id="email" placeholder="Your Email"/>

        <label for="message">Message</label>
        <textarea id="message" rows="5" placeholder="Your Message"/>

        <button type="submit">Send Message</button>
      </form>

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

export default Contact;
