var Location = [];
var current = [];
var forecast = [];
var searchInput = document.querySelector("#searchInput");
var searchBtn = document.querySelector("#searchBtn");

async function getWeather(country) {
  try {
    var response = await fetch(
      `https://api.weatherapi.com/v1/forecast.json?key=9499ec3185a44a63a08160518250311&q=${country}&days=3`
    );
    var mydata = await response.json();

    Location = mydata.location;
    current = mydata.current;
    forecast = mydata.forecast.forecastday;
    displayWeather(Location, current, forecast);
  } catch (error) {
    console.log("error", error);
  }
}

function displayWeather(Location, current, forecast) {
  let days = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  // helper: get weekday name from date
  function getDayName(dateString) {
    let d = new Date(dateString);
    return days[d.getDay()];
  }

  let today = forecast[0];
  let tomorrow = forecast[1];
  let afterTomorrow = forecast[2];

  var cart = `
    <!-- TODAY -->
    <div class="col-md-4 weather-today bg-dark rounded-start-3">
      <div class="d-flex py-3 px-4 justify-content-between align-items-center bg-darked">
        <h6 class="m-0 p-0 fw-light">${getDayName(today.date)}</h6>
        <h6 class="m-0 p-0 fw-light">${new Date(
          today.date
        ).getDate()} ${new Date(today.date).toLocaleString("en-US", {
    month: "long",
  })}</h6>
      </div>
      <div class="d-flex p-4 flex-column justify-content-between align-items-start gap-3">
        <h6 class="mt-3 fw-lighter">${Location.country} - ${Location.name}</h6>
        <h1 class="fw-bolder display-1">${current.temp_c}°C 
          <img src="https:${current.condition.icon}" style="width: 80px"/>
        </h1>
        <p class="text-primary mt-2">${current.condition.text}</p>
      </div>
      <div class="d-flex justify-content-around small px-4 pb-4">
        <span><i class="fa-solid fa-droplet me-1"></i>${
          current.humidity
        }%</span>
        <span><i class="fa-solid fa-wind me-1"></i>${
          current.wind_kph
        } km/h</span>
        <span><i class="fa-solid fa-compass me-1"></i>${current.wind_dir}</span>
      </div>
    </div>

    <!-- TOMORROW -->
    <div class="col-md-4 weather-tomorrow bg-darked ">
      <h6 class="m-0 py-3 px-4 fw-light bg-dark">${getDayName(
        tomorrow.date
      )}</h6>
      <div class="d-flex flex-column justify-content-evenly align-items-center mt-5 gap-2">
        <img src="https:${tomorrow.day.condition.icon}" alt="icon" width="64">
        <h2 class="fw-bolder">${tomorrow.day.maxtemp_c}°C</h2>
        <p class="temp-small">${tomorrow.day.mintemp_c}°</p>
        <p class="text-primary">${tomorrow.day.condition.text}</p>
      </div>
    </div>

    <!-- AFTER TOMORROW -->
    <div class="col-md-4 weather-after bg-dark ">
      <h6 class="m-0 py-3 px-4 fw-light bg-darked">${getDayName(
        afterTomorrow.date
      )}</h6>
      <div class="d-flex flex-column justify-content-evenly align-items-center mt-5 gap-2">
        <img src="https:${
          afterTomorrow.day.condition.icon
        }" alt="icon" width="64">
        <h2 class="fw-bolder">${afterTomorrow.day.maxtemp_c}°C</h2>
        <p class="temp-small">${afterTomorrow.day.mintemp_c}°</p>
        <p class="text-primary">${afterTomorrow.day.condition.text}</p>
      </div>
    </div>
  `;

  document.querySelector(".firstCard").innerHTML = cart;
}

function search() {
  searchBtn.addEventListener("click", function () {
    getWeather(searchInput.value);
  });

  searchInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      getWeather(searchInput.value);
    }
  });

  searchInput.addEventListener("input", function () {
    let country = searchInput.value.trim();
    if (country.length >= 2) {
      getWeather(country);
    }
  });
}

search();
getWeather("egypt");
