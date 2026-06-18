import React, { useState } from 'react';
import logoImg from '../assets/img/logo.png';

const Header = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  // State to handle the Shopify-style side drawer slide-out cart
  const [isCartOpen, setIsCartOpen] = useState(false);

  const toggleDropdown = (e) => {
    e.preventDefault();
    setIsDropdownOpen(!isDropdownOpen);
  };

  const noUnderline = { textDecoration: 'none' };

  return (
    <>
      <div className="top-header">
        <div className="container">
          <div className="row align-items-center">
            
            {/* Logo Column */}
            <div className="col-md-3">
              <div className="logo">
                <a href="" style={noUnderline}>
                  <img src={logoImg} alt="Logo" />
                </a>
              </div>
            </div>

            {/* Search Bar Column */}
            <div className="col-md-6">
              <div className="search">
                <input type="text" placeholder="Search" />
                <button><i class="fa fa-search"></i></button>
              </div>
            </div>

            {/* User Account & Cart Column */}
            <div className="col-md-3">
              <div className="user">
                
                {/* Account Dropdown */}
                <div className={`dropdown ${isDropdownOpen ? 'show' : ''}`}>
                  <a href="#" className="dropdown-toggle" onClick={toggleDropdown} style={noUnderline}>
                    My Account
                  </a>
                  <div className={`dropdown-menu ${isDropdownOpen ? 'show' : ''}`}>
                    <a href="#" className="dropdown-item" style={noUnderline}>Login</a>
                    <a href="#" className="dropdown-item" style={noUnderline}>Register</a>
                  </div>
                </div>

                {/* 🛒 Shopify-Style Cart Trigger */}
                <div className="cart" onClick={() => setIsCartOpen(true)} style={{ cursor: 'pointer' }}>
                  <i className="fa fa-cart-plus"></i>
                  <span>(0)</span>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* 🛍️ SHOPIFY-STYLE SIDE DRAWER CART PANEL */}
      {/* Dark Overlay Background */}
      <div 
        className={`cart-drawer-overlay ${isCartOpen ? 'active' : ''}`} 
        onClick={() => setIsCartOpen(false)}
      />

      {/* Actual Slide-Out Drawer Panel */}
      <div className={`cart-drawer ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-drawer-header">
          <h3>Your Cart (0)</h3>
          <button className="close-btn" onClick={() => setIsCartOpen(false)}>&times;</button>
        </div>

        {/* Drawer Body Items Container */}
        <div className="cart-drawer-body">
          {/* Empty Cart State Placeholder */}
          <div className="empty-cart-msg">
            <i className="fa fa-shopping-basket"></i>
            <p>Your cart is currently empty.</p>
          </div>
        </div>

        {/* Drawer Footer Checkout Panel */}
        <div className="cart-drawer-footer">
          <div className="cart-subtotal">
            <span>Subtotal:</span>
            <span>$0.00</span>
          </div>
          <a href="cart.html" className="btn btn-secondary w-100 mb-2" style={noUnderline}>View Cart</a>
          <a href="checkout.html" className="btn btn-primary w-100" style={noUnderline}>Checkout</a>
        </div>
      </div>
    </>
  );
};

export default Header;