import { useState, useEffect } from "react";
import "../App.css";
import { useDispatch, useSelector } from "react-redux";
import { fetchWeather, clearWeather } from "../redux/slice/Apimodulerepository";

function ApiModule() {
  const dispatch = useDispatch();
  const { data: weather, isLoading, error } = useSelector((state) => state.Api);

  const [city, setCity] = useState("");
  const [unit, setUnit] = useState("C");

  // Search weather
  const handleSearch = () => {
    if (!city.trim()) {
      return;
    }
    dispatch(fetchWeather(city));
  };

  const handleClear = () => {
    setCity("");
    dispatch(clearWeather());
  };

  useEffect(() => {
    if (city.trim() === "") {
      dispatch(clearWeather());
    }
  }, [city, dispatch]);

  const convertTemp = (temp) => {
    if (unit === "F") {
      return Math.round((temp * 9) / 5 + 32);
    }
    return Math.round(temp);
  };

  // Change temperature unit
  const handleUnitChange = (selectedUnit) => {
    setUnit(selectedUnit);
  };

  return (
    <div className="weather-app">
      <div className="weather-container">
        {/* Header */}
        <header className="weather-header">
          <div>
            <h1>Weatherly</h1>
            <p>Your daily weather companion</p>
          </div>

          <div className="unit-toggle">
            <button
              className={unit === "C" ? "active" : ""}
              onClick={() => handleUnitChange("C")}
            >
              °C
            </button>

            <button
              className={unit === "F" ? "active" : ""}
              onClick={() => handleUnitChange("F")}
            >
              °F
            </button>
          </div>
        </header>

        {/* Search */}
        <div className="search-box">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSearch();
              }
            }}
          />
          <button type="button" onClick={handleClear} className="clear-btn">
            Clear
          </button>

          <button onClick={handleSearch} disabled={isLoading}>
            {isLoading ? "Searching..." : "Search"}
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="loading">
            <p>Loading weather data...</p>
          </div>
        )}

        {/* Error */}
        {!isLoading && error && (
          <div className="error-message">
            <p>City Not Found!</p>
          </div>
        )}

        {/* Weather Data */}
        {!isLoading && !error && weather && (
          <>
            {/* Main Weather */}
            <section className="main-weather">
              <div className="location-info">
                <h2>
                  {weather.name}, {weather.sys?.country}
                </h2>
                <p>{new Date().toDateString()}</p>
              </div>

              <div className="weather-main-info">
                <div className="weather-icon">
                  <img
                    src={`https://openweathermap.org/img/wn/${weather.weather?.[0]?.icon}@2x.png`}
                    alt={weather.weather?.[0]?.description}
                  />
                </div>

                <div>
                  <h1>
                    {convertTemp(weather.main.temp)}°{unit}
                  </h1>

                  <p>{weather.weather[0].description}</p>
                </div>
              </div>

              <div className="feels-like">
                Feels like {convertTemp(weather.main.feels_like)}°{unit}
              </div>
            </section>

            {/* Min / Max */}
            <div className="temp-range">
              <div>
                <span>↓ Minimum</span>
                <h3>
                  {convertTemp(weather.main.temp_min)}°{unit}
                </h3>
              </div>

              <div>
                <span>↑ Maximum</span>
                <h3>
                  {convertTemp(weather.main.temp_max)}°{unit}
                </h3>
              </div>
            </div>

            {/* Weather Details */}
            <section className="weather-details">
              <h2>Today's Highlights</h2>

              <div className="details-grid">
                <div className="detail-card">
                  <span>💧</span>
                  <p>Humidity</p>
                  <h3>{weather.main.humidity}%</h3>
                </div>

                <div className="detail-card">
                  <span>💨</span>
                  <p>Wind Speed</p>
                  <h3>{(weather.wind.speed * 3.6).toFixed(1)} km/h</h3>
                </div>

                <div className="detail-card">
                  <span>🌡️</span>
                  <p>Pressure</p>
                  <h3>{weather.main.pressure} hPa</h3>
                </div>

                <div className="detail-card">
                  <span>👁️</span>
                  <p>Visibility</p>
                  <h3>{(weather.visibility / 1000).toFixed(1)} km</h3>
                </div>
              </div>
            </section>
          </>
        )}

        {/* Footer */}
        <footer className="weather-footer">
          Weatherly • Powered by OpenWeather API
        </footer>
      </div>
    </div>
  );
}

export default ApiModule;

// import { useState } from "react";
// import "../App.css";
// import { fetchApi } from "../redux/slice/Api";
// import { useDispatch, useSelector } from "react-redux";

// function ApiModule() {
//   const dispatch = useDispatch();
//   const state = useSelector((state) => state.Api);
//   console.log("Redux State:", state);

//   const [city, setCity] = useState("");
//   const [unit, setUnit] = useState("C");

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");
//   const [weather, setWeather] = useState(null);

//   if (state?.city.isLoading) {
//     return <h1>Loading... </h1>;
//   }

//   // Fetch weather from API
//   const handleSearch = async () => {
//     if (!city.trim()) {
//       setError("Please enter a city name");
//       return;
//     }

//     try {
//       setError("");

//       const data = await dispatch(fetchApi(city)).unwrap();

//       setWeather(data);
//     } catch (error) {
//       setWeather(null);
//       setError(error.message || "Something went wrong");
//     }
//   };

//   // Convert Celsius to Fahrenheit
//   const convertTemp = (temp) => {
//     if (unit === "F") {
//       return Math.round((temp * 9) / 5 + 32);
//     }
//     return Math.round(temp);
//   };

//   const handleUnitChange = (selectedUnit) => {
//     setUnit(selectedUnit);
//   };

//   return (
//     <div className="weather-app">
//       <div className="weather-container">
//         {/* Header */}
//         <header className="weather-header">
//           <div>
//             <h1>Weatherly</h1>
//             <p>Your daily weather companion</p>
//           </div>

//           <div className="unit-toggle">
//             <button
//               className={unit === "C" ? "active" : ""}
//               onClick={() => handleUnitChange("C")}
//             >
//               °C
//             </button>

//             <button
//               className={unit === "F" ? "active" : ""}
//               onClick={() => handleUnitChange("F")}
//             >
//               °F
//             </button>
//           </div>
//         </header>

//         {/* Search */}
//         <div className="search-box">
//           <input
//             type="text"
//             placeholder="Search city..."
//             value={city}
//             onChange={(e) => setCity(e.target.value)}
//             onKeyDown={(e) => {
//               if (e.key === "Enter") handleSearch();
//             }}
//           />
//           <button
//             onClick={(e) => dispatch(e)}
//             // onClick={handleSearch}
//             disabled={loading}
//           >
//             {loading ? "Searching..." : "Search"}
//           </button>
//           {state?.city.data && state?.city.data.map((e) => <li>{e.city}</li>)}
//         </div>

//         {/* Error */}
//         {error && <p className="error-message">{error}</p>}

//         {/* Loading */}
//         {loading && (
//           <div className="loading">
//             <p>Loading weather data...</p>
//           </div>
//         )}

//         {/* Weather Data */}
//         {!loading && !error && weather && (
//           <>
//             {/* Main Weather */}
//             <section className="main-weather">
//               <div className="location-info">
//                 <h2>
//                   {weather.name}, {weather.sys.city}
//                 </h2>

//                 <p>{new Date().toDateString()}</p>
//               </div>

//               <div className="weather-main-info">
//                 <div className="weather-icon">
//                   <img
//                     src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
//                     alt={weather.weather[0].description}
//                   />
//                 </div>

//                 <div>
//                   <h1>
//                     {convertTemp(weather.main.temp)}°{unit}
//                   </h1>
//                   <p>{weather.weather[0].description}</p>
//                 </div>
//               </div>

//               <div className="feels-like">
//                 Feels like {convertTemp(weather.main.feels_like)}°{unit}
//               </div>
//             </section>

//             {/* Min / Max */}
//             <div className="temp-range">
//               <div>
//                 <span>↓ Minimum</span>
//                 <h3>
//                   {convertTemp(weather.main.temp_min)}°{unit}
//                 </h3>
//               </div>

//               <div>
//                 <span>↑ Maximum</span>
//                 <h3>
//                   {convertTemp(weather.main.temp_max)}°{unit}
//                 </h3>
//               </div>
//             </div>

//             {/* Weather Details */}
//             <section className="weather-details">
//               <h2>Today's Highlights</h2>

//               <div className="details-grid">
//                 <div className="detail-card">
//                   <span>💧</span>
//                   <p>Humidity</p>
//                   <h3>{weather.main.humidity}%</h3>
//                 </div>

//                 <div className="detail-card">
//                   <span>💨</span>
//                   <p>Wind Speed</p>
//                   <h3>{(weather.wind.speed * 3.6).toFixed(1)} km/h</h3>
//                 </div>

//                 <div className="detail-card">
//                   <span>🌡️</span>
//                   <p>Pressure</p>
//                   <h3>{weather.main.pressure} hPa</h3>
//                 </div>

//                 <div className="detail-card">
//                   <span>👁️</span>
//                   <p>Visibility</p>
//                   <h3>{weather.visibility / 1000} km</h3>
//                 </div>
//               </div>
//             </section>
//           </>
//         )}

//         {/* Footer */}
//         <footer className="weather-footer">
//           Weatherly • Powered by OpenWeather API
//         </footer>
//       </div>
//     </div>
//   );
// }

// export default ApiModule;
