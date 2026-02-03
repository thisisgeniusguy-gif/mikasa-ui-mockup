import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Home from './Components/Home/Home'
import Footer from './Components/Footer/Footer'
import backgroundImage from './assets/background12.png';

function App() {
  const backgroundStyle = {
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
    };

  return (
    <>
    <Navbar />
      <div className="main-content" style={backgroundStyle}>
        <div className="main-container">
        <Home />
        <Footer />
        </div>
      </div>
      
    </>
  )
}

export default App
