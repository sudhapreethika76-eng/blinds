import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/f1.jpg';
import image2 from '../assets/images/f2.jpg';
import image3 from '../assets/images/f3.avif';
import image4 from '../assets/images/f4.jpg';

import image5 from '../assets/images/p1.jpg';
import image6 from '../assets/images/p2.jpg';
import image7 from '../assets/images/p3.avif';
import image8 from '../assets/images/p4.jpg';
import image9 from '../assets/images/p5.avif';
import image10 from '../assets/images/p6.jpg';
import image11 from '../assets/images/p7.avif';
import image12 from '../assets/images/p8.jpg';
import image13 from '../assets/images/p9.avif';
import image14 from '../assets/images/p10.avif';




function Products() {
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
      

      
    





      









  
  <section class="py-5 text-center bg-light">
    <div class="container">
      <h1>Our Curtains & Blinds Collection</h1>
      <p>Explore premium curtains and blinds for every room in your home</p>
    </div>
  </section>

  
  <section class="py-5">
    <div class="container">
      <div class="row g-4">
    
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card shadow-sm">
            <img src={image1} class="card-img-top" alt="Curtain 1"/>
            <div class="card-body text-center">
              <h5 class="card-title">Luxury Living Room Curtain</h5>
              <p class="card-text">₹2,500</p>
              <a href="#" class="btn btn-outline-primary">Shop Now</a>
            </div>
          </div>
        </div>

        
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card shadow-sm">
            <img src={image2} class="card-img-top" alt="Curtain 2"/>
            <div class="card-body text-center">
              <h5 class="card-title">Modern Bedroom Curtain</h5>
              <p class="card-text">₹1,800</p>
              <a href="#" class="btn btn-outline-primary">Shop Now</a>
            </div>
          </div>
        </div>

        
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card shadow-sm">
            <img src={image3} class="card-img-top" alt="Curtain 3"/>
            <div class="card-body text-center">
              <h5 class="card-title">Elegant Sheer Curtain</h5>
              <p class="card-text">₹1,200</p>
              <a href="#" class="btn btn-outline-primary">Shop Now</a>
            </div>
          </div>
        </div>

        
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="card shadow-sm">
            <img src={image4} class="card-img-top" alt="Curtain 4"/>
            <div class="card-body text-center">
              <h5 class="card-title">Luxury Roller Blind</h5>
              <p class="card-text">₹2,000</p>
              <a href="#" class="btn btn-outline-primary">Shop Now</a>
            </div>
          </div>
        </div>

      </div>
    </div>
  </section>

  
     







        

<section class="products-section">
  <h2 class="section-title">FIND YOUR STYLE</h2>

  <div class="products-grid">

  
    <div class="product-card">
      <div class="image-box">
        <img src={image5} alt="Curtain"/>
        <span class="price-tag">₹1,850</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">ROYAL BEDROOM CURTAIN</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image6} alt="Curtain"/>
        <span class="price-tag">₹1,250</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name"> KITCHEN CURTAIN</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image7} alt="Curtain"/>
        <span class="price-tag">₹2,150</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">VELVET CURTAIN</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image8} alt="Curtain"/>
        <span class="price-tag">₹980</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">LINEN BREEZE CURTAIN</h4>
    </div>



<div class="product-card">
      <div class="image-box">
        <img src={image9} alt="Curtain"/>
        <span class="price-tag">₹2,150</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">FLORAL FANTACY CURTAIN</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image10} alt="Curtain"/>
        <span class="price-tag">₹980</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">ROMAN STYLE BLIND</h4>
    </div>



    <div class="product-card">
      <div class="image-box">
        <img src={image11} alt="Curtain"/>
        <span class="price-tag">₹2,150</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">BEDROOM BLIND</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image12} alt="Curtain"/>
        <span class="price-tag">₹980</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">OFFICE MODERN BLIND</h4>
    </div>


    <div class="product-card">
      <div class="image-box">
        <img src={image13} alt="Curtain"/>
        <span class="price-tag">₹2,150</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">KITCHEN WATERPROOF BLIND</h4>
    </div>

    
    <div class="product-card">
      <div class="image-box">
        <img src={image14} alt="Curtain"/>
        <span class="price-tag">₹980</span>
        <div class="shop-overlay">Shop Now</div>
      </div>
      <h4 class="product-name">LUXURY BLIND</h4>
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

export default Products;
