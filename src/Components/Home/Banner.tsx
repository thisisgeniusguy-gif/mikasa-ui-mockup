import React from "react";
import './Banner.css';
import BannerImage from '../../Assets/Recipe.jpg';

function Banner() {

    return (
        <div className="banner-section">
            <img src={BannerImage} alt="Promotional Banner" />
            <div className="banner-main-text">
                <div className="banner-side-text">
                    <h3>Dress your table</h3>
                    <p> Create a fabulous new look for your next event. Choose from various styles and ideas.</p>
                    <div className="items-list">
                        <div className="item-contents-banner">
                            <div className="item">Contemporary</div>
                            <div className="item">Traditional</div>
                            <div className="item">Brunch</div>
                            <div className="item">Themes</div>
                            <div className="item">Buffet</div>
                            <div className="item">Wine & Cheese</div>
                        </div>

                        <span className="see-more">See More Dress Your Table Ideas</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Banner;