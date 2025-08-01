const API_KEY = 'ce3e0d82575a8900621bda1e5df3a5f9'; // Replace with your OpenWeatherMap API key
const weatherDiv = document.getElementById("weather");
const forecastDiv = document.getElementById("forecast");
const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const toggleDark = document.getElementById("toggleDark");

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) {
    getWeather(city);
    getForecast(city);
  }
});

toggleDark.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});

async function getWeather(city) {
  weatherDiv.innerHTML = "Loading...";
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`);
    const data = await res.json();

    if (data.cod !== 200) {
      weatherDiv.innerHTML = "City not found!";
      return;
    }

    weatherDiv.innerHTML = `
      <h2>${data.name}</h2>
      <p><strong>${data.weather[0].main}</strong> - ${data.weather[0].description}</p>
      <p>🌡️ ${data.main.temp}°C</p>
      <p>💨 ${data.wind.speed} m/s</p>
      <p>💧 ${data.main.humidity}% humidity</p>
    `;
  } catch (err) {
    weatherDiv.innerHTML = "Error loading data.";
  }
}

async function getForecast(city) {
  forecastDiv.innerHTML = "Loading forecast...";
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`);
    const data = await res.json();

    if (data.cod !== "200") {
      forecastDiv.innerHTML = "Forecast not available.";
      return;
    }

    const days = data.list.filter(item => item.dt_txt.includes("12:00:00"));

    forecastDiv.innerHTML = "<h3>5-Day Forecast</h3>";
    days.slice(0, 5).forEach(day => {
      const date = new Date(day.dt_txt);
      forecastDiv.innerHTML += `
        <div class="forecast-day">
          <h4>${date.toDateString()}</h4>
          <p>${day.weather[0].main} - ${day.weather[0].description}</p>
          <p>🌡️ ${day.main.temp}°C</p>
        </div>
      `;
    });
  } catch (err) {
    forecastDiv.innerHTML = "Error loading forecast.";
  }
}
