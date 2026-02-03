import React from "react";
import './Navbar.css';
import Logo from '../../Assets/logo.png';
import BridalIcon from '../../Assets/bridelRegistry.jpg';

function Navbar() {
    const Items = 999;
    const Amount = "9999.99";

    return (
        <nav>
            <div className="top-menu">
                <div className="logo"><img src={Logo} /></div>
                <div className="right-menu">
                    <div className="user-name">Welcome Jeffery (Sign Out)</div>
                    <div className="account-info">My Account</div>
                    <div className="cart-details">{Items} Items - {Amount} Checkout</div>
                    <div className="help-section">Customer Service</div>
                </div>
            </div>
            <div className="bottom-menu">
                <div className="nav-links">
                    <a href="#home">Dining</a>
                    <a href="#about">Crystal</a>
                    <a href="#contact">By Brand</a>
                    <a href="#contact">What's New</a>
                    <a href="#contact">Find a Gift</a>
                    <a href="#contact">Wedding Ideas</a>
                    <a href="#contact">Clearance & Special Offers</a>
                    <div className="search-bar">
                        <input type="text" placeholder="Search Keyword/Item #" />
                        <span className="search-icon">GO</span>
                    </div>
                </div>
            </div>
            <div className="promo-banner">
                    <div className="promo-items-container">
                    <div className="promo-item">Free Shipping on Orders Over $50!</div>
                    <div>○</div>
                    <div className="promo-item">Holiday Platters</div>
                    <div>○</div>
                    <div className="promo-item">Celebrate Thanksgiving</div>
                    </div>
                     <div>
                        <div className="Bridal-registry">
                            <img src={BridalIcon} alt="Bridal Registry Icon" />
                            Bridal Registry</div>
                     </div>
            </div>
        </nav>
    );
}
export default Navbar;