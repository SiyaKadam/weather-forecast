const apiKey = "eac24b7864f89f7ec2df533a61a7fae0";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector("#city-input");
const searchBtn = document.querySelector("#search-btn");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const result = await fetch(apiUrl + city + `&appid=${apiKey}` );
    const data = await result.json();
    
    console.log(data);
    if (data.cod === "404") {
            alert("City not found. Please enter a valid city name.");
            return;
    }
    


    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = data.main.temp + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " km/hr";
    
    const weatherCondition = data.weather[0].main;
    console.log("Weather Condition:", weatherCondition);
    if (weatherCondition === "Clear"){
         weatherIcon.src = "images1/clear.png";
    } else if (weatherCondition === "Clouds") {
        weatherIcon.src = "images1/clouds.png";
    } else if (weatherCondition == "Drizzle") {
        weatherIcon.src = "images1/drizzle.png";
    } else if (weatherCondition == "Smoke") {
        weatherIcon.src = "images1/mist.png";
    } else if (weatherCondition == "Rain") {
        weatherIcon.src = "images1/rain.png";
    } else if (weatherCondition == "Snow") {
        weatherIcon.src = "images1/snow.png";
    } else {
        weatherIcon.src = "images1/default.png";
    }
}

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        const city = searchBox.value.trim();
        if (city) {
            checkWeather(city);
        }
    }
});

searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
     if (city) {
        checkWeather(city);
    } else {
        alert("Please enter a city name.");
    }
});
