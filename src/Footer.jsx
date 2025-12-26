// src/Footer.jsx
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="brand">
          <h3>FakeStore</h3>
          <p>Premium shopping experience made simple.</p>
        </div>

        <div className="links">
          <div>
            <h4>Company</h4>
            <a href="#">About Us</a>
            <a href="#">Careers</a>
            <a href="#">Blog</a>
          </div>

          <div>
            <h4>Support</h4>
            <a href="#">Help Center</a>
            <a href="#">Contact Us</a>
            <a href="#">Returns & Refunds</a>
          </div>

          <div>
            <h4>Legal</h4>
            <a href="#">Privacy Policy</a>
            <a href="#">Terms & Conditions</a>
            <a href="#">Copyright</a>
          </div>
        </div>

        <div className="newsletter">
          <h4>Stay Updated</h4>
          <form onSubmit={(e)=>e.preventDefault()}>
            <input type="email" placeholder="Email address" />
            <button>Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} FakeStore. All rights reserved.</p>
      </div>
    </footer>
  );
}
