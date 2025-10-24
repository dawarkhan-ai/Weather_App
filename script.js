const apiKey = "2a87b922565fd73f38d149fd93a00a53"

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("cityInput");
const weatherInfo = document.getElementById("weatherInfo");

searchBtn.addEventListener("click", getWeather);

async function getWeather() {
    const city = cityInput.value.trim();
    if (!city) {
         weatherInfo.innerHTML = `<p>Please enter a city name!</p>`;
         return;
    }

    try {
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        displayWeather(data);
    } catch (error) {
        weatherInfo.innerHTML = `<p>${error.message}</p>`;
    }
}

function displayWeather(data) {
    const {name, main, weather } = data;
    weatherInfo.innerHTML = `
        <h2>${name}</h2>
        <p>${weather[0].main} (${weather[0].description})</p>
        <p>🌡️ Temp: ${main.temp}°C</p>
        <p>💧 Humidity: ${main.humidity}%</p>
    `;
}