import React from "react";

export default function WeatherDisplay({ weather }) {
  return (
    <div className="weather-card">
      <h2>{weather.name}, {weather.sys.country}</h2>
      <p>🌡 Temperature: {weather.main.temp}°C</p>
      <p>🌥 Condition: {weather.weather[0].main}</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌬 Wind: {weather.wind.speed} m/s</p>
    </div>
  );
}
