import { Link } from 'react-router-dom'
import './Fire.css'

function FirePage() {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/fire-festival.pdf'
    link.download = 'FireFestival.pdf'
    link.click()
  }

  return (
    <div className="expanded-view">
      <h1>Fire Festival - A Fiery Celebration</h1>
      <p>
        The Fire Festival is a tradition celebrating the return of light after the long winter. 
        It honors Norse heritage with torchlit processions, fire sculptures, and dramatic performances.
      </p>

      <div className="gallery">
        <img src="src/images/DOD2.jpg" alt="Fire Procession" />
        <img src="src/images/DOD2.jpg" alt="Burning Viking Ship" />
        <img src="src/images/DOD3.jpg" alt="Torchbearers" />
      </div>
      <h1>Hitory</h1>
      <p>Other fire festivals, like Beltane, have roots in ancient Celtic traditions, marking the beginning of summer and celebrating fertility and the power of fire. </p>
      <h1>Date</h1>
      <p>The Fire Festival, is celebrated just before the Wednesday before Nowruz (Persian New Year), which is on March 19th, 2025. </p>

      <button className="btn" onClick={handleDownload}>Download PDF</button>
      <Link to="/">
        <button className="btn" style={{ marginLeft: '10px' }}>Go Back</button>
      </Link>
    </div>
  )
}

export default FirePage
