import React from "react";

export default function ForecastDisplay({ forecast }) {
  return (
    <div className="forecast-grid">
      {forecast.map((item) => (
        <div key={item.dt} className="forecast-item">
          <p>{new Date(item.dt_txt).toLocaleDateString()}</p>
          <p>{item.weather[0].main}</p>
          <p>🌡 {item.main.temp}°C</p>
          <p>💧 {item.main.humidity}%</p>
        </div>
      ))}
    </div>
  );
}
