import { Link } from 'react-router-dom';
import './Dia.css';

function DiaPage() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/dia-de-los-muertos.pdf'; // place your PDF in the /public folder
    link.download = 'DiaDeLosMuertos.pdf';
    link.click();
  };

  return (
    <div className="expanded-view">
      <h1>Día De Los Muertos - Day of the Dead</h1>
      <p>
        Día De Los Muertos is a time to honor and celebrate the lives of those who have passed.
        Families create altars, decorate with marigolds, and enjoy special foods like pan de muerto.
      </p>

      <div className="gallery">
        <img src="src/assets/images/DOD1.jpg" alt="Day of the Dead Celebration" />
        <img src="src/assets/images/DOD2.jpg" alt="Decorated Altar" />
        <img src="src/assets/images/DOD3.jpg" alt="Marigold Flowers" />
      </div>
      <h1>History</h1>
      <p>Mexican academics are divided on whether the festivity has genuine indigenous pre-Hispanic roots or whether it is a 20th-century rebranded version of a Spanish tradition developed during the presidency of Lázaro Cárdenas to encourage Mexican nationalism through an "Aztec" identity.The festivity has become a national symbol in recent decades and it is taught in the nation's school system asserting a native origin</p>
      <h1>Date</h1>
      <p>Is a holiday traditionally celebrated on November 1 and 2, though other days, such as October 31 or November 6, may be included depending on the locality.</p>

      <button className="btn" onClick={handleDownload}>Download PDF</button>
      <Link to="/">
        <button className="btn" style={{ marginLeft: '10px' }}>Go Back</button>
      </Link>
    </div>
  );
}

export default DiaPage;
