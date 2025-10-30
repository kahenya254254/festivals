import React, { useState, useEffect } from 'react';
import './Tick.css';

function Tick() {
  const [count, setCount] = useState(0);
  const [dateTime, setDateTime] = useState('');
  const [location, setLocation] = useState('');

  // Increment the count
  const incrementCount = () => setCount(count + 1);

  // Decrement the count but stop at 0
  const decrementCount = () => {
    if (count > 0) setCount(count - 1);
  };

  // Update current date & time
  const updateTime = () => {
    const currentDate = new Date();
    setDateTime(currentDate.toLocaleString());
  };

  // Get geolocation (latitude and longitude)
  const updateLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLocation(`Lat: ${lat.toFixed(2)}, Lon: ${lon.toFixed(2)}`);
        },
        () => setLocation('Location not available')
      );
    } else {
      setLocation('Geolocation not supported');
    }
  };

  // Run once on mount
  useEffect(() => {
    updateTime();
    const timeInterval = setInterval(updateTime, 1000); // update every second
    updateLocation();

    return () => clearInterval(timeInterval); // cleanup interval
  }, []);

  return (
    <div className="App" id="Buy Tickets">
      <h1>Buy your tickets: {count}</h1>

      <div className="button-container">
        <button onClick={incrementCount} className="count-button">+</button>
        <button onClick={decrementCount} className="count-button">-</button>
      </div>

      <div className="ticker-container">
        <div className="ticker-text">
          <span>
            Current Date & Time: {dateTime} | Current Location: {location}
          </span>
        </div>
      </div>
    </div>
  );
}

export default Tick;
