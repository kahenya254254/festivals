import { Link } from 'react-router-dom'
import './Fire.css'

function Fire() {
  return (
    <div className="norway">
      <div className="image4">
        <img src="src/images/viking2.jpg" alt="Fire Festival" />
      </div>

      <div className="fire">
        <h1>Fire Festival</h1>
        <p>
          Celebrates the return of light after winter and honors the islands' <br />
          Norse heritage.
        </p>
        <Link to="/fire">
          <button className="btn">Learn More</button>
        </Link>
      </div>
    </div>
  )
}

export default Fire