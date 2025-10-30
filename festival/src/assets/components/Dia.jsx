import { Link } from 'react-router-dom'
import './Dia.css'

function Dia() {
  return (
    <div className="dia">
      <div className="heading">
        <h1>Día De Los Muertos</h1>
        <p>
          Day of the Dead is a joyful time that <br />
          helps people remember the deceased and celebrate their memory.
        </p>
        <Link to="/dia">
          <button className="btn">Learn More</button>
        </Link>
      </div>

      <div className="image3">
        <img src="src/images/pexels-luis-pardo-1056514282-29040579.jpg" alt="Día De Los Muertos" />
      </div>
    </div>
  )
}

export default Dia
