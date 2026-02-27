import React from 'react';
import { Link } from 'react-router-dom';


import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';



import icon from '../assets/images/icon.jpg';

import image1 from '../assets/images/g1.avif';
import image2 from '../assets/images/g2.jpg';
import image3 from '../assets/images/g3.jpg';
import image4 from '../assets/images/g4.jpg';



function Customize() {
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
      

      
    

<section className="py-5" id="customize">
  <div className="container">
    <h2 className="text-center mb-4">Customize Your Curtain</h2>

    <div className="card p-4 shadow-sm mx-auto" style={{maxWidth: "500px"}}>
      <h5 className="mb-2">Choose Color:</h5>
      <div className="d-flex gap-2 mb-4 color-options">
        <input type="radio" id="red" name="color" />
        <label className="color-red" for="red" title="Red"></label>

        <input type="radio" id="blue" name="color" />
        <label className="color-blue" for="blue" title="Blue"></label>

        <input type="radio" id="green" name="color" />
        <label className="color-green" for="green" title="Green"></label>

        <input type="radio" id="yellow" name="color" />
        <label className="color-yellow" for="yellow" title="Yellow"></label>

        <input type="radio" id="purple" name="color" />
        <label className="color-purple" for="purple" title="Purple"></label>
      </div>

    
      <h5 className="mb-2">Choose Fabric:</h5>
      <div className="d-flex flex-wrap gap-2 mb-3 fabric-options">
        <input type="radio" id="cotton" name="fabric" />
        <label for="cotton">Cotton</label>

        <input type="radio" id="silk" name="fabric" />
        <label for="silk">Silk</label>

        <input type="radio" id="linen" name="fabric" />
        <label for="linen">Linen</label>

        <input type="radio" id="velvet" name="fabric" />
        <label for="velvet">Velvet</label>

        <input type="radio" id="satin" name="fabric" />
        <label for="satin">Satin</label>
      </div>

      <p className="mt-3 fw-bold">Your selection will be visible here.</p>
    </div>
  </div>
</section>






      
<section class="custom-info">

  <h2 class="info-title">How It Works</h2>

  <div class="info-steps">
    <div class="step-box">
      <h3>1. Choose Your Style</h3>
      <p>Select fabric, color, and curtain type that suits your interior.</p>
    </div>

    <div class="step-box">
      <h3>2. Enter Measurements</h3>
      <p>Provide your window size to get a perfectly tailored fit.</p>
    </div>

    <div class="step-box">
      <h3>3. We Stitch & Deliver</h3>
      <p>Our experts craft your curtains with precision and deliver to your home.</p>
    </div>
  </div>


  <h2 class="info-title">Measurement Guide</h2>

  <div class="measure-box">
    <p><strong>Width:</strong> Measure rod to rod, not window frame.</p>
    <p><strong>Height:</strong> Decide floor-length or window-length style.</p>
    <p><strong>Fullness:</strong> Add extra width for rich folds and luxury look.</p>
  </div>


  <h2 class="info-title">Why Go Custom?</h2>

  <div class="benefit-grid">
    <div>Perfect Fit for Any Window</div>
    <div>Exclusive Fabric Choices</div>
    <div>Better Light Control</div>
    <div>Premium Tailoring Finish</div>
  </div>


  <div class="cta-box">
    <h3>Need Help Choosing?</h3>
    <p>Our design team will help you select the right fabric and measurements.</p>
    <button>Request Assistance</button>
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

export default Customize;
