import React from 'react'
import './Body.css'

function Body() {
  return (
    <div className="hero">
      <div className="hero-image">
        <img src="src/images/pexels-benjaminfarren-21790487.jpg" alt="" />
        <div className="text">
          <h1 className="body-text">
            Experience the Magic of <span>MOONLIGHT EVENTS</span> <br /> 
            Festivals Around the World
          </h1>
          <div className="hero-buttons">
            <button className="btn">Shop Merch</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Body
