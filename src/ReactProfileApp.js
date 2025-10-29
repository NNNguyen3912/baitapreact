import React, { useEffect, useState, useRef } from "react";
import "./styles.css";

// React port of the provided static site
export default function ReactProfileApp() {
  const [active, setActive] = useState("contact");
  const [weatherHtml, setWeatherHtml] = useState("Loading weather...");

  // Currency state
  const [fromAmount, setFromAmount] = useState(0);
  const [toAmount, setToAmount] = useState(0);
  const [fromCurrency, setFromCurrency] = useState("VND");
  const [toCurrency, setToCurrency] = useState("USD");
  const exchangeRate = 25000; // same as original script

  const inkLayerRef = useRef(null);

  useEffect(() => {
    // Create ink-layer element once
    const inkLayer = document.createElement("div");
    inkLayer.id = "ink-layer";
    inkLayer.style.position = "fixed";
    inkLayer.style.left = "0";
    inkLayer.style.top = "0";
    inkLayer.style.width = "100vw";
    inkLayer.style.height = "100vh";
    inkLayer.style.pointerEvents = "none";
    inkLayer.style.overflow = "hidden";
    inkLayer.style.zIndex = "1";
    document.body.appendChild(inkLayer);
    inkLayerRef.current = inkLayer;

    function createInkEffect(e) {
      const moneyTable = document.getElementById("money-transfer");
      if (moneyTable && moneyTable.contains(e.target)) return;

      const ink = document.createElement("div");
      ink.classList.add("ink-drop");
      ink.style.left = e.pageX + "px";
      ink.style.top = e.pageY + "px";
      const size = Math.random() * 30 + 20;
      ink.style.width = ink.style.height = size + "px";
      inkLayer.appendChild(ink);

      for (let i = 0; i < 4; i++) {
        const splash = document.createElement("div");
        splash.classList.add("ink-splash");
        const offsetX = (Math.random() - 0.5) * 80;
        const offsetY = (Math.random() - 0.5) * 80;
        splash.style.left = e.pageX + offsetX + "px";
        splash.style.top = e.pageY + offsetY + "px";
        const splashSize = Math.random() * 15 + 10;
        splash.style.width = splash.style.height = splashSize + "px";
        inkLayer.appendChild(splash);
        setTimeout(() => splash.remove(), 1500);
      }
      setTimeout(() => ink.remove(), 2000);
    }

    document.addEventListener("mousemove", createInkEffect);

    return () => {
      document.removeEventListener("mousemove", createInkEffect);
      if (inkLayer && inkLayer.parentElement) inkLayer.remove();
    };
  }, []);

  useEffect(() => {
    // Fetch weather once (Ho Chi Minh City coords as original)
    async function fetchWeather() {
      const latitude = 10.7769;
      const longitude = 106.7009;
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=3&timezone=auto`;
      try {
        const response = await fetch(url);
        const data = await response.json();
        const weather = data.current_weather;
        const html = `Current Weather (Ho Chi Minh City)<br>Temperature: ${weather.temperature}\u00B0C<br>Condition: ${getWeatherDescription(weather.weathercode)}<br>Time: ${new Date(weather.time).toLocaleTimeString()}`;
        setWeatherHtml(html);
      } catch (err) {
        console.error("Error fetching weather:", err);
        setWeatherHtml("Error loading weather");
      }
    }
    fetchWeather();
  }, []);

  function getWeatherDescription(code) {
    const weatherCodes = {
      0: "Clear sky",
      1: "Mainly clear",
      2: "Partly cloudy",
      3: "Overcast",
      45: "Fog",
      48: "Depositing rime fog",
      51: "Light drizzle",
      53: "Moderate drizzle",
      55: "Dense drizzle",
      61: "Light rain",
      63: "Moderate rain",
      65: "Heavy rain",
      80: "Light rain showers",
      81: "Moderate rain showers",
      82: "Violent rain showers",
      95: "Thunderstorm",
      96: "Thunderstorm with light hail",
      99: "Thunderstorm with heavy hail",
    };
    return weatherCodes[code] || "Unknown";
  }

  // Currency convert -- keep same logic
  function convertCurrency(source) {
    let from = parseFloat(fromAmount) || 0;
    let to = parseFloat(toAmount) || 0;

    if (source === "from") {
      if (fromCurrency === toCurrency) {
        to = from;
      } else if (fromCurrency === "VND" && toCurrency === "USD") {
        to = from / exchangeRate;
      } else if (fromCurrency === "USD" && toCurrency === "VND") {
        to = from * exchangeRate;
      }
      setToAmount(Number.isFinite(to) ? to.toFixed(2) : "0.00");
    } else if (source === "to") {
      if (fromCurrency === toCurrency) {
        from = to;
      } else if (toCurrency === "VND" && fromCurrency === "USD") {
        from = to / exchangeRate;
      } else if (toCurrency === "USD" && fromCurrency === "VND") {
        from = to * exchangeRate;
      }
      setFromAmount(Number.isFinite(from) ? from.toFixed(2) : "0.00");
    }
  }

  // Helper to render info-tables similarly
  const InfoTable = ({ id, children }) => (
    <table className={`info-table ${active === id ? "active" : ""}`} id={id}>
      {children}
    </table>
  );

  return (
    <div className="app-root">
      <div className="header">
        <img id="header-img" src="NguyenNgocNgnuyen.png" alt="Chữ ký Nguyen Ngoc Nguyen" />
      </div>

      <div className="container">
        <div className="sidebar">
          <button onClick={() => setActive("contact")}>Contact</button>
          <button onClick={() => setActive("education")}>Education</button>
          <button onClick={() => setActive("skills")}>Skills</button>
          <button onClick={() => setActive("languages")}>Languages</button>
          <button onClick={() => setActive("certificates")}>Certificates</button>
          <button onClick={() => setActive("money-transfer")}>Money Transfer</button>
        </div>

        <div className="content">
          <InfoTable id="contact">
            <tbody>
              <tr>
                <td>Email: nguyennguyen16042004@gmail.com</td>
              </tr>
              <tr>
                <td>Phone Number: 0767 485 652</td>
              </tr>
              <tr>
                <td>Address: Thu Duc ward, Ho Chi Minh city, Viet Nam</td>
              </tr>
            </tbody>
          </InfoTable>

          <InfoTable id="education">
            <tbody>
              <tr>
                <td>UNIVERSITY OF SCIENCE</td>
              </tr>
              <tr>
                <td>BACHELOR OF PHYSICS AND ENGINEERING PHYSICS</td>
              </tr>
              <tr>
                <td>2022 - 2026</td>
              </tr>
            </tbody>
          </InfoTable>

          <InfoTable id="skills">
            <tbody>
              <tr>
                <td>Programs: Java, C#, C/C++, Python</td>
              </tr>
              <tr>
                <td>Skills: OOP, DSA, SQL, Git version control</td>
              </tr>
              <tr>
                <td>Tool: Unity, Microsoft Visual Studio, MySQL, Blender, Github</td>
              </tr>
            </tbody>
          </InfoTable>

          <InfoTable id="languages">
            <tbody>
              <tr>
                <td>Vietnamese</td>
              </tr>
              <tr>
                <td>English (B1 - Intermediate)</td>
              </tr>
            </tbody>
          </InfoTable>

          <InfoTable id="certificates">
            <tbody>
              <tr>
                <td>Basic Office Computing Certificates - Issued by VNUHCM</td>
              </tr>
            </tbody>
          </InfoTable>

          <InfoTable id="money-transfer">
            <tbody>
              <tr>
                <td colSpan="2" style={{ textAlign: "center", padding: 10 }}>
                  <h3 style={{ color: "#2d2d2d", fontFamily: "Georgia, serif" }}>Currency Converter</h3>
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right", padding: 5 }}>
                  <label htmlFor="fromAmount" style={{ color: "#2d2d2d", fontFamily: "Georgia, serif" }}>From Amount:</label>
                </td>
                <td style={{ textAlign: "left", padding: 5 }}>
                  <input
                    type="number"
                    id="fromAmount"
                    placeholder="Enter amount"
                    min="0"
                    step="0.01"
                    style={{ margin: 5, padding: 5 }}
                    value={fromAmount}
                    onChange={(e) => {
                      setFromAmount(e.target.value);
                      convertCurrency("from");
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right", padding: 5 }}>
                  <label htmlFor="fromCurrency" style={{ color: "#2d2d2d", fontFamily: "Georgia, serif" }}>Currency:</label>
                </td>
                <td style={{ textAlign: "left", padding: 5 }}>
                  <select
                    id="fromCurrency"
                    style={{ margin: 5, padding: 5 }}
                    value={fromCurrency}
                    onChange={(e) => {
                      setFromCurrency(e.target.value);
                      convertCurrency("from");
                    }}
                  >
                    <option value="VND">VND</option>
                    <option value="USD">USD</option>
                  </select>
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right", padding: 5 }}>
                  <label htmlFor="toAmount" style={{ color: "#2d2d2d", fontFamily: "Georgia, serif" }}>To Amount:</label>
                </td>
                <td style={{ textAlign: "left", padding: 5 }}>
                  <input
                    type="number"
                    id="toAmount"
                    placeholder="Result"
                    min="0"
                    step="0.01"
                    style={{ margin: 5, padding: 5, background: "#f0f0f0" }}
                    value={toAmount}
                    onChange={(e) => {
                      setToAmount(e.target.value);
                      convertCurrency("to");
                    }}
                  />
                </td>
              </tr>

              <tr>
                <td style={{ textAlign: "right", padding: 5 }}>
                  <label htmlFor="toCurrency" style={{ color: "#2d2d2d", fontFamily: "Georgia, serif" }}>Currency:</label>
                </td>
                <td style={{ textAlign: "left", padding: 5 }}>
                  <select
                    id="toCurrency"
                    style={{ margin: 5, padding: 5 }}
                    value={toCurrency}
                    onChange={(e) => {
                      setToCurrency(e.target.value);
                      convertCurrency("from");
                    }}
                  >
                    <option value="USD">USD</option>
                    <option value="VND">VND</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </InfoTable>

          <div
  id="weather"
  className="weather-widget"
  style={{
    position: "absolute",
    top: "10px",
    right: "10px",
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderRadius: "8px",
    padding: "10px",
    fontFamily: "Georgia, serif",
    fontSize: "14px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)",
    zIndex: 1000,
  }}
  dangerouslySetInnerHTML={{ __html: weatherHtml }}
></div>

        </div>
      </div>
    </div>
  );
}
