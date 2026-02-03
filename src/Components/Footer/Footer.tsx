import React from "react";
import './Footer.css';

function Footer() {
    return (
        <div className="footer">
            <div className="footer-left-section">
                <div className="footer-links">
                    <a href="#home">About Mikasa</a> |
                    <a href="#about">Customer Service</a> |
                    <a href="#contact">Privacy Policy</a> |
                </div>
                <div className="Calling-info"> For assistance, call us at 1-800-555-1234 (Mon - Fri 8:30 a.m. - 5:00 p.m. EST) or Email Us</div>
                <p>© Copy right 2026 Mikasa & Company</p>
            </div>
            <div className="footer-right-section">
                <div className="newsletter-signup" >
                    <span className="signup-text">Sign up to recieve special offers & promotions from Mikasa.</span>
                    <div>
                        <input type="text" placeholder="Enter your email address" />
                        <button className="subscribe-button">Sign Up</button>
                    </div>

                </div>
            </div>
        </div>
    );
}
export default Footer;