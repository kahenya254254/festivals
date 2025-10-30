import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about" id='about'>
      <div className="us">
        <h2>About Us</h2>
        <p>
          We are passionate about exploring and sharing the joy of festivals from all corners of the globe. 
          Our mission is to bring people together through the celebration of culture and tradition.
        </p><br />
        <p>MOONLIGHT EVENTS organizes festivals around the world, in collaboration with municipalities, and local city associations, where we have been hosting festivals for many years.</p><br />
        <p>Festivals exist to strengthen young people's understanding of other cultures, to develop a tolerant attitude of young people towards cultural differences, to gain respect for ethnic characteristics and unique forms of artistic realization. </p>
        
      </div>

      <div className="design">
        <p>© 2025 <span>Moonlight Events</span></p>
      </div>
    </div>
  );
}

export default About;
