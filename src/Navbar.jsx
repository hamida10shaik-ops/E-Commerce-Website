import React from "react";
import "./Navbar.css";
import { FaShoppingCart } from "react-icons/fa";

function Navbar({ cartCount, onCartClick }) {
  return (
    <div className="navbar">
      <div className="navbar-left">
        <h2 className="navbar-logo">FakeStore</h2>
      </div>

      <div className="navbar-right">
        <div className="cart-container" onClick={onCartClick}>
          <FaShoppingCart className="cart-icon" />
          {cartCount > 0 && (
            <span className="cart-badge">{cartCount}</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Navbar;
