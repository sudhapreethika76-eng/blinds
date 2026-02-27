import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/c1.jpg';
import image2 from '../assets/images/i1.jpg';
import image3 from '../assets/images/i2.avif';
import image4 from '../assets/images/i3.jpg';




function Home() {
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
      

      
      
          

    
<br></br>
     
<section
        className="text-center text-white d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `url(${image1})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          height: '90vh',
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: "3rem", fontFamily: "'Palatino Linotype', serif" }}>Elegance in Every Fold</h1>
        <p style={{ fontSize: "1.3rem", margin: "20px 0" }}>Custom Curtains & Blinds for a Timeless Home</p>
          <Link to="Products" className="btn btn-primary btn-lg mt-3">Shop Now</Link>
        </div>
      </section>
  





      {/* Featured Products */}
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-4">Featured Collections</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src={image2} className="card-img-top" alt="Luxury Drapes" />
                <div className="card-body">
                  <h5 className="card-title">Luxury Drapes</h5>
                  <p className="card-text">starts from ₹9,000</p>
                  <a href="#" className="btn btn-outline-primary">View</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src={image3} className="card-img-top" alt="Roller Blinds" />
                <div className="card-body">
                  <h5 className="card-title">Roller Blinds</h5>
                  <p className="card-text">starts from ₹8,000</p>
                  <a href="#" className="btn btn-outline-primary">View</a>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card shadow-sm">
                <img src={image4}className="card-img-top" alt="Bedroom Curtains" />
                <div className="card-body">
                  <h5 className="card-title">Bedroom Curtains</h5>
                  <p className="card-text">starts from ₹6,000</p>
                  <a href="#" className="btn btn-outline-primary">View</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

     
          
              
      {/* Why Choose Us */}
      <section style={{ padding: "80px 20px", backgroundColor: "#fff8f0" }}>
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "50px", fontSize: "2rem", fontFamily: "'Georgia', serif" }}>Why Our Clients Love Us</h2>
          <div className="row text-center g-4">
            <div className="col-md-3">
              <div style={{ padding: "30px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
                <h5>Timeless Quality</h5>
                <p>Premium fabrics for lasting elegance.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div style={{ padding: "30px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
                <h5>Custom Designs</h5>
                <p>Made to fit your style perfectly.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div style={{ padding: "30px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
                <h5>Affordable Luxury</h5>
                <p>Classic style that suits every budget.</p>
              </div>
            </div>
            <div className="col-md-3">
              <div style={{ padding: "30px", backgroundColor: "#fff", borderRadius: "8px", boxShadow: "0 4px 10px rgba(0,0,0,0.05)" }}>
                <h5>Fast Delivery</h5>
                <p>Prompt and careful installation service.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

     




  <section class="testimonial">
    <div class="container">
      <h2 class="text-center mb-5">Customer Testimonials</h2>
      <div class="row g-4">
        <div class="col-md-4">
          <div class="card shadow-sm p-3">
            <p>"Beautiful curtains! The quality is amazing and delivery was fast."</p>
            <h6>- Ram S.</h6>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card shadow-sm p-3">
            <p>"My living room looks completely transformed. Highly recommend!"</p>
            <h6>- Abithasri K.</h6>
          </div>
        </div>
        <div class="col-md-4">
          <div class="card shadow-sm p-3">
            <p>"Affordable and stylish curtains. Great customer service too."</p>
            <h6>- Pooja P.</h6>
          </div>
        </div>
      </div>
    </div>
  </section>

  

  
<br></br>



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

export default Home;
