//this is with using openweather api .
//the openweather api needs apikeys 
import { useState } from "react";
import "./App.css";
import { FaTemperatureHigh } from "react-icons/fa";
import { FaWind } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";

const api = {
  key: "0dee5e55595629f210e8dadc3fd5441e",
  base: "https://api.openweathermap.org/data/2.5/",
};

function App() {
  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState({});

  const searchPressed = () => {
    fetch(
      `${api.base}weather?q=${search}&units=metric&appid=${api.key}`
    )
      .then((res) => res.json())
      .then((result) => {
        console.log(result);
        setWeather(result);
      });
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Weather App</h1>

        <div>
          <input
            type="text"
            placeholder="Enter city"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button onClick={searchPressed}>Search</button>
        </div>

        {typeof weather.main !== "undefined" ? (
          <div>
            {/* Location */}
            <p>{weather.name}</p>

            {/* Temperature */}
            <p>{weather.main.temp}°C</p>
            {/* Weather Icon*/}
<img
      src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
      alt="weather icon"
    />

           <div className="details">

  <div className="detail-box">
    <FaWind />
    <p>{weather.wind.speed} km/h</p>
    <span>Wind</span>
  </div>

  <div className="detail-box">
    <WiHumidity />
    <p>{weather.main.humidity}%</p>
    <span>Humidity</span>
  </div>
</div>

            {/* Description */}
            <p classname="condition  ">
              {weather.weather[0].description}</p>
          </div>
          
        ) : (
          ""
        )}
      </header>
    </div>
  );
}

export default App;