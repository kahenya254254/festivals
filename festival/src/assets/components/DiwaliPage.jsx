import { Link } from 'react-router-dom'
import './Diwali.css'

function DiwaliPage() {
  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = '/path/to/your/diwali.pdf' 
    link.download = 'Diwali.pdf'
    link.click()
  }

  return (
    <div className="expanded-view">
      <h1>Diwali - The Festival of Lights</h1>
      <p>
        Diwali, also known as Deepavali, is one of the most significant festivals in India.
        It signifies the triumph of light over darkness and good over evil.
      </p>

      <div className="gallery">
        <img src="src/images/diwaliC.jpg" alt="Diwali Celebration" />
        <img src="src/images/diwaliL.jpg" alt="Diwali Lights" />
        <img src="src/images/pexels-suvan-chowdhury-37305-167080(1).jpg" alt="Diwali Fireworks" />
      </div><br />
      <h1>History</h1>
      <p>For the Hindus, the holiday symbolizes the return of Prince Rama of Ayodhya with his wife, Sita, and brother, Lakshman, from a 14-year-long exile and a war in which Prince Rama stood victorious.</p>
      <h1>Dates</h1>
      <p>The five-day celebration is observed every year sometime from the second half of October to the first half of November coinciding with a new moon (amāvasyā) as per the Hindu lunisolar calendar.</p>


      <button className="btn" onClick={handleDownload}>Download PDF</button>
      <Link to="/">
        <button className="btn" style={{ marginLeft: '10px' }}>Go Back</button>
      </Link>
    </div>
  )
}

export default DiwaliPage
