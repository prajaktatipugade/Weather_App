import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./index.css";

const NearbyCafes = () => {
  const [position, setPosition] = useState([16.704987, 74.243255]); // default: Kolhapur
  const [cafes, setCafes] = useState([]);

  // Custom Icons
  const userIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.7/dist/images/marker-icon.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });

  const cafeIcon = new L.Icon({
    iconUrl: "https://cdn-icons-png.flaticon.com/512/2972/2972185.png",
    iconSize: [30, 30],
    iconAnchor: [15, 30],
  });

  // Fetch user's current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        setPosition([latitude, longitude]);
      },
      (err) => console.error("Error getting location:", err)
    );
  }, []);

  // Load cafes from JSON
  useEffect(() => {
    fetch("/cafes.json")
      .then((res) => res.json())
      .then((data) => setCafes(data))
      .catch((err) => console.error("Error loading cafes:", err));
  }, []);

  return (
    <div className="map-wrapper">
      {/* Sidebar */}
      <div className="sidebar">
        <h2>☕ Nearby Cafés</h2>
        {cafes.map((cafe) => (
          <div key={cafe.id} className="cafe-item">
            <strong>{cafe.name}</strong>
          </div>
        ))}
      </div>

      {/* Map */}
      <MapContainer center={position} zoom={15} className="map">
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        />
        {/* User Marker */}
        <Marker position={position} icon={userIcon}>
          <Popup>You are here 📍</Popup>
        </Marker>
        {/* Café Markers */}
        {cafes.map((cafe) => (
          <Marker key={cafe.id} position={[cafe.lat, cafe.lon]} icon={cafeIcon}>
            <Popup>{cafe.name}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default NearbyCafes;
