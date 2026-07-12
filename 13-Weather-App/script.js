let input = document.querySelector("input");
let button = document.querySelector("button");

let temp = document.querySelector(".temp");
let description = document.querySelector(".description");
let humidity = document.querySelector(".humidity");
let wind = document.querySelector(".wind");

button.addEventListener("click", function () {

    let city = input.value;

    if (city === "") {

    description.textContent = "⚠️ Please enter a city name.";
    temp.textContent = "Temperature: --°C";
    humidity.textContent = "Humidity: --%";
    wind.textContent = "Wind Speed: -- km/h";

    return; // STOPS THIS FUNCTION IMMEDIATELY

}

    let apiKey = "51da4558f9cbe2ec7f91a71f2fa07a61";

    let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    console.log(url);

temp.textContent = "Temperature: Loading...";
description.textContent = "Weather: Loading...";
humidity.textContent = "Humidity: Loading...";
wind.textContent = "Wind Speed: Loading...";

    // fetch() returns a Promise.
    // fetch(url) 👉 Place order
    fetch(url)

        // .then() waits for the Promise to complete successfully.
        .then(function (response) {

            // Convert the JSON response into a JavaScript object.
            return response.json();

        })

        .then(function (data) {

            // 200 means success, 404 means city not found.
            if (data.cod == 200) {

                // main is an object.
                temp.textContent = `Temperature: ${data.main.temp}°C`;

                // weather is an array, so we use [0] to access the first weather object.
                description.textContent = `Weather: ${data.weather[0].description}`;

                humidity.textContent = `Humidity: ${data.main.humidity}%`;

                wind.textContent = `Wind Speed: ${data.wind.speed} km/h`;

            } else {

                temp.textContent = "Temperature: --°C";
                description.textContent = "❌ City not found";
                humidity.textContent = "Humidity: --%";
                wind.textContent = "Wind Speed: -- km/h";

            }

        });

});