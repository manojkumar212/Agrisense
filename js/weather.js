// =====================
// WEATHER MODULE
// =====================
let weatherData = null;

const WEATHER_ICONS = {
  'Clear': '☀️', 'Clouds': '⛅', 'Rain': '🌧️',
  'Drizzle': '🌦️', 'Thunderstorm': '⛈️', 'Snow': '❄️',
  'Mist': '🌫️', 'Haze': '🌫️', 'Fog': '🌁'
};

const FORECAST_DATA = [
  { day: 'Mon', icon: '☀️', temp: '32°' },
  { day: 'Tue', icon: '⛅', temp: '29°' },
  { day: 'Wed', icon: '🌧️', temp: '25°' },
  { day: 'Thu', icon: '🌦️', temp: '27°' },
  { day: 'Fri', icon: '☀️', temp: '33°' }
];

async function initWeather() {
  if (navigator.geolocation) {
    // Add a timeout of 5 seconds to prevent getting stuck on "Locating..."
    const geoTimeout = setTimeout(() => {
      console.warn("Geolocation timed out. Using default.");
      useDefaultWeather();
    }, 5000);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        clearTimeout(geoTimeout);
        fetchWeather(pos);
      },
      (err) => {
        console.error("Geolocation Error Code: " + err.code + " - " + err.message);
        clearTimeout(geoTimeout);
        useDefaultWeather();
      },
      { 
        enableHighAccuracy: true, 
        timeout: 8000, 
        maximumAge: 0 
      }
    );
  } else {
    useDefaultWeather();
  }
}

async function fetchWeather(pos) {
  const { latitude: lat, longitude: lon } = pos.coords;
  const API_KEY = 'bd5e378503939ddaee76f12ad7a97608'; // public demo key
  try {
    const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    if (!res.ok) throw new Error('API error');
    const data = await res.json();
    weatherData = {
      temp: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      wind: Math.round(data.wind.speed * 3.6),
      desc: data.weather[0].main,
      city: data.name,
      rainChance: data.clouds?.all || 0
    };
    renderWeather();
  } catch (e) {
    useDefaultWeather();
  }
}

function useDefaultWeather() {
  weatherData = {
    temp: 31, feelsLike: 33, humidity: 68,
    wind: 14, desc: 'Partly Cloudy', city: 'Hyderabad',
    rainChance: 35
  };
  renderWeather();
}

function renderWeather() {
  if (!weatherData) return;
  const icon = WEATHER_ICONS[weatherData.desc] || '⛅';
  // Topbar mini
  const wIcon = document.getElementById('weatherIcon');
  const wTemp = document.getElementById('weatherTemp');
  const wCity = document.getElementById('weatherCity');
  if (wIcon) wIcon.textContent = icon;
  if (wTemp) wTemp.textContent = `${weatherData.temp}°C`;
  if (wCity) wCity.textContent = weatherData.city;
  // Topbar stat
  const ts = document.getElementById('tempStat');
  if (ts) ts.textContent = `${weatherData.temp}°`;
  // Card
  const bigIcon = document.getElementById('weatherBigIcon');
  const bigTemp = document.getElementById('weatherTempBig');
  const desc = document.getElementById('weatherDesc');
  const humid = document.getElementById('humidityVal');
  const wind = document.getElementById('windVal');
  const rain = document.getElementById('rainChance');
  const loc = document.getElementById('weatherLocation');
  if (bigIcon) bigIcon.textContent = icon;
  if (bigTemp) bigTemp.textContent = `${weatherData.temp}°C`;
  if (desc) desc.textContent = weatherData.desc;
  if (humid) humid.textContent = `${weatherData.humidity}%`;
  if (wind) wind.textContent = `${weatherData.wind} km/h`;
  if (rain) rain.textContent = `${weatherData.rainChance}%`;
  if (loc) loc.textContent = weatherData.city;
  // Forecast
  renderForecast();
  // Advisory
  renderAdvisory();
  // Irrigation status
  const irrStat = document.getElementById('irrigationStatus');
  if (irrStat) {
    if (weatherData.rainChance > 60) {
      irrStat.textContent = 'Skip';
      irrStat.style.color = 'var(--blue)';
    } else if (weatherData.humidity > 70) {
      irrStat.textContent = 'Low';
    } else {
      irrStat.textContent = 'Normal';
    }
  }
}

function renderForecast() {
  const fc = document.getElementById('weatherForecast');
  if (!fc) return;
  fc.innerHTML = '';
  FORECAST_DATA.forEach(d => {
    fc.innerHTML += `<div class="forecast-day">
      <div class="f-day">${d.day}</div>
      <div class="f-icon">${d.icon}</div>
      <div class="f-temp">${d.temp}</div>
    </div>`;
  });
}

function renderAdvisory() {
  const grid = document.getElementById('advisoryGrid');
  if (!grid) return;
  const wd = weatherData || { temp: 30, humidity: 60, rainChance: 20, wind: 10 };
  const advisories = getAdvisories(wd);
  grid.innerHTML = '';
  advisories.forEach(a => {
    grid.innerHTML += `
      <div class="advisory-card">
        <div class="advisory-icon">${a.icon}</div>
        <div class="advisory-title">${a.title}</div>
        <div class="advisory-content">${a.content}</div>
        <div class="advisory-action">👉 ${a.action}</div>
      </div>`;
  });
}

function getAdvisories(wd) {
  const advisories = [];
  // Irrigation
  if (wd.rainChance > 60) {
    advisories.push({ icon:'🚿', title:'Irrigation Advisory', content:`Rain expected (${wd.rainChance}% chance). Soil moisture will be sufficient.`, action:'Avoid irrigation for next 48 hours' });
  } else if (wd.temp > 35) {
    advisories.push({ icon:'🚿', title:'Irrigation Advisory', content:`High temperature (${wd.temp}°C). Crops need more water. Irrigate in early morning or evening.`, action:'Irrigate within next 24 hours — early morning preferred' });
  } else {
    advisories.push({ icon:'🚿', title:'Irrigation Advisory', content:`Temperature ${wd.temp}°C, Humidity ${wd.humidity}%. Normal irrigation schedule.`, action:'Irrigate as per crop schedule' });
  }
  // Pest/Disease risk
  if (wd.humidity > 75 && wd.temp > 25) {
    advisories.push({ icon:'🐛', title:'Disease Alert', content:`High humidity (${wd.humidity}%) + warm temp = fungal disease risk HIGH. Watch for blast, blight, rust.`, action:'Preventive spray: Mancozeb 2.5g/L within 2 days' });
  } else if (wd.humidity > 60) {
    advisories.push({ icon:'🐛', title:'Pest Watch', content:`Moderate humidity. Monitor crops for sucking pests (aphids, whiteflies). Risk is MEDIUM.`, action:'Inspect crops twice this week' });
  } else {
    advisories.push({ icon:'🐛', title:'Pest Status', content:`Low pest pressure conditions today. Continue regular monitoring.`, action:'Weekly crop inspection is sufficient' });
  }
  // Sowing advice
  if (wd.temp >= 25 && wd.temp <= 35 && wd.humidity > 50) {
    advisories.push({ icon:'🌱', title:'Sowing Conditions', content:`Good conditions for Kharif crops. Temperature and humidity are favorable.`, action:'Sowing can be done — prepare seeds' });
  } else if (wd.temp < 20) {
    advisories.push({ icon:'🌱', title:'Sowing Conditions', content:`Cool temperature (${wd.temp}°C). Good for Rabi crops like Wheat, Mustard, Gram.`, action:'Ideal for Rabi crop sowing' });
  } else {
    advisories.push({ icon:'🌱', title:'Sowing Conditions', content:`Temperature ${wd.temp}°C. Check crop-specific sowing guidelines for this season.`, action:'Consult crop calendar before sowing' });
  }
  // Wind
  if (wd.wind > 30) {
    advisories.push({ icon:'💨', title:'Wind Alert', content:`High wind speed (${wd.wind} km/h). Risk of lodging for tall crops like maize and sugarcane.`, action:'DO NOT spray pesticides today — wind will carry away chemicals' });
  } else {
    advisories.push({ icon:'💨', title:'Spray Conditions', content:`Wind speed ${wd.wind} km/h. Good conditions for pesticide/fertilizer spraying.`, action:'Spray early morning (6-9 AM) for best absorption' });
  }
  // Temperature stress
  if (wd.temp > 40) {
    advisories.push({ icon:'🌡️', title:'Heat Stress Alert', content:`Extreme heat (${wd.temp}°C). Crops may face heat stress. Risk of flower/fruit drop.`, action:'Spray Potassium Nitrate 1% to reduce heat stress' });
  } else if (wd.temp < 10) {
    advisories.push({ icon:'🌡️', title:'Cold Stress Alert', content:`Low temperature (${wd.temp}°C). Risk of frost damage for vegetables and young crops.`, action:'Cover nursery beds tonight. Irrigate to prevent frost' });
  } else {
    advisories.push({ icon:'🌡️', title:'Temperature Status', content:`Temperature ${wd.temp}°C — within normal range for most crops. No immediate action needed.`, action:'Continue normal farm operations' });
  }

  return advisories;
}
