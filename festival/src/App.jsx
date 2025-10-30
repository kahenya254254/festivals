import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './assets/components/Navbar'
import Body from './assets/components/Body'
import Diwali from './assets/components/Diwali'
import Dia from './assets/components/Dia'
import Fire from './assets/components/Fire'
import Footer from './assets/components/Footer'
import About from './assets/components/About'
import DiwaliPage from './assets/components/DiwaliPage'
//  import { useLocation } from 'react-router-dom'
import './App.css';
import DiaPage from './assets/components/DiaPage'
import FirePage from './assets/components/FirePage'
import Tick from './assets/components/Tick'
import Location from './assets/components/Location'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={
          <>
            <Body />
            <Diwali />
            <Dia />
            <Fire />
            <About />
            <Tick/>
            <Footer />
            <Location/>


          </>
        } />
        <Route path="/diwali" element={<DiwaliPage />} />
        <Route path="/dia" element={<DiaPage />} />
        <Route path="/fire" element={<FirePage/>} />
      </Routes>
    </Router>
    
    
  )
}

export default App
