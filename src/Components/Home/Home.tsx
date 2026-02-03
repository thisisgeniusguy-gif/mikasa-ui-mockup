import React from "react";
import Banner from "./Banner";
import './Home.css';
import PromoGlass from '../../Assets/promo_glass.png';
import PromoAlbum from '../../Assets/promo_album.png';
import PromoPlates from '../../Assets/promo_plates.png';

function Home() {
    const PromoGlassStyle = {
        backgroundImage: `url(${PromoGlass})`,
        backgroundPosition: 'left bottom',
        backgroundRepeat: 'no-repeat',
    };

    const PromoAlbumStyle = {
        backgroundImage: `url(${PromoAlbum})`,
        backgroundRepeat: 'no-repeat',
    };

    const PromoPlatesStyle = {
        backgroundImage: `url(${PromoPlates})`,
        backgroundPosition: 'left bottom',
        backgroundRepeat: 'no-repeat',
    };
    
  return (
    <div className="Home-container">
        <div className="banner-component">
            <Banner />
        </div>
        <div className="content-section">
            <div className="latest-promo-items">    
                <div className="item-1" style={PromoGlassStyle}>
                    <div className="item-title">
                        <p>You'll love our fine stemware collection</p>
                    </div>
                    <span className="content">
                        Duis aute irure dolor in reprehenderit in voluptate velit.
                    </span>
                    <div className="shop-now-button">See all stemware</div>
                </div>
                <div className="separator"></div>
                <div className="item-2" style={PromoPlatesStyle}>
                    <div className="item-title">
                        <p>Home accent for the holidays</p>
                    </div>
                    <span className="content">
                        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur
                    </span>
                    <div className="shop-now-button">See all home accents</div>
                </div>
                <div className="separator"></div>
                  <div className="item-3" style={PromoAlbumStyle}>
                      <div className="item-contents">
                          <div className="item-title">
                              <p>Mikasa clearance sale 20% to 80% off</p>
                          </div>
                          <span className="content">
                              Duis aute irure dolor in reprehenderit in voluptater. cillum dolore eu fugiat nulla pariatur.
                          </span>
                          <div className="shop-now-button">See all clearance items</div>
                      </div>
                      <div className="item-empty-space"></div>
                  </div>
            </div>

        </div>
    </div>
  );
}   

export default Home;