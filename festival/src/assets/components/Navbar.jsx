import React, { useState,useEffect } from 'react'
import './Navbar.css'

function Navbar() {
  const [viewerCount, setViewerCount] = useState(0)
  const [menuOpen] = useState(false)
  useEffect(() => {
    const count = localStorage.getItem('viewerCount')
    const newCount = count ? parseInt(count) + 1 : 1
    localStorage.setItem('viewerCount', newCount)
    setViewerCount(newCount)
  }, [])

  return (
    <nav className='navbar'>
      <h1 className='logo'>Moonlight Event</h1>
      <div className='menu-icon' onClick={() => setMenuOpen(!menuOpen)}>
        &#9776;
      </div>
      <ul className={menuOpen ? 'links active' : 'links'}>
        <li><a href='#about'>About</a></li>
        <li><a href='#diwali'>Festival</a></li>
        <li><a href='#contact'>Contact</a></li>
        <li><a href='#Buy Tickets'>Buy Tickets</a></li>
      </ul>
      <div className="viewer-count">
        <span>{viewerCount} Viewers</span>
      </div>
    </nav>
  )
}

export default Navbar





   