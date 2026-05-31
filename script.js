function getWeather() {

    const city = document.getElementById("cityInput").value.toLowerCase();

    let weatherData = {
        delhi: {
            temp: "38°C",
            weather: "Sunny",
            humidity: "45%",
            wind: "12 km/h",
            feels: "40°C"
        },
        mumbai: {
            temp: "31°C",
            weather: "Cloudy",
            humidity: "75%",
            wind: "18 km/h",
            feels: "34°C"
        },
        indore: {
            temp: "35°C",
            weather: "Clear",
            humidity: "50%",
            wind: "10 km/h",
            feels: "37°C"
        },
        rewa: {
            temp: "36°C",
            weather: "Sunny",
            humidity: "48%",
            wind: "11 km/h",
            feels: "38°C"
        }
    };

    if(weatherData[city]) {

        document.getElementById("city").innerText = city.toUpperCase();
        document.getElementById("temp").innerText = weatherData[city].temp;
        document.getElementById("weather").innerText = weatherData[city].weather;
        document.getElementById("humidity").innerText = weatherData[city].humidity;
        document.getElementById("wind").innerText = weatherData[city].wind;
        document.getElementById("feels").innerText = weatherData[city].feels;

    } else {

        alert("City not found! Try Delhi, Mumbai, Indore or Rewa");

    }
}