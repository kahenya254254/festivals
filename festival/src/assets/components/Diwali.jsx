import { Link } from 'react-router-dom';
import './Diwali.css';

function Diwali() {
  return (
    <div className="festivals-section" id='diwali'>
      <h2 className="festivals-heading">Celebrate the World's Most Spectacular Festivals! 🎉</h2>
      <div className="wali">
        <div className="image2">
          <img src="src/images/pexels-camera-treasure-928922-17262008.jpg" alt="Diwali Festival" />
        </div>
        <div className="heading1">
          <h1>Diwali</h1>
          <p>
            Also called Deepavali or Deepawali, it is the Hindu <br />
            festival of lights, symbolizing the victory of light over darkness.
          </p>
          <Link to="/diwali">
            <button className="btn">Learn More</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Diwali;
