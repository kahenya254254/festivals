import React, { useState, useEffect } from 'react';

import './Location.css'
function Location() {
  const [coords, setCoords] = useState(null);
  const [locationName, setLocationName] = useState('Locating...');
  const [error, setError] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;
          setCoords({ lat, lng });

          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`,
              {
                headers: {
                  'User-Agent': 'MaverickDresses/1.0 (maverick.dresses@gmail.com)',
                },
              }
            );
            const data = await response.json();
            if (data && data.address) {
              setLocationName(
                data.address.city || data.address.town || data.address.village || 'Your Location'
              );
            } else {
              setLocationName('Unknown Location');
            }
          } catch (err) {
            setLocationName('Failed to fetch location');
          }
        },
        (err) => {
          setError('Location access denied');
          setLocationName('Unavailable');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser');
      setLocationName('Unavailable');
    }
  }, []);

  return (
    <div className="contactmap">
      <h3>{locationName}</h3>
      {coords ? (
        <iframe
          width="100%"
          height="400"
          style={{ border: 0 }}
          loading="lazy"
          allowFullScreen
          src={`https://www.google.com/maps?q=${coords.lat},${coords.lng}&z=15&output=embed`}
          title="User Location Map"
        ></iframe>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <p>Locating your area...</p>
      )}
    </div>
  );
}

export default Location;
