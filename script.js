const btn = document.getElementById("fetchbtn");
const shwtmp = document.getElementById("temp");
const shwwnd = document.getElementById("wind");
const shwcde = document.getElementById("weathercode");
const shwtme = document.getElementById("time");
const shwloc = document.getElementById("location");
fetchWeatherData("Ahmedabad");
btn.addEventListener("click", function () {
  // alert("Button clicked!");
  let city = document.getElementById("cityinput").value || "Ahmedabad";
  fetchWeatherData(city);
});

async function fetchWeatherData(city) {
  let longitude = await getLogitude(city);
  let latitude = await getLatitude(city);
  //    alert(longitude + " " + latitude);
  const weatherRes = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
  );
  const weatherData = await weatherRes.json();
  // alert(JSON.stringify(weatherData));
  let temperature = weatherData.current_weather.temperature;
  let windspeed = weatherData.current_weather.windspeed;
  let weathercode = weatherData.current_weather.weathercode;
  let time = weatherData.current_weather.time;
  shwtmp.innerText = "Temperature: " + temperature + " °C";
  shwwnd.innerText = "Windspeed: " + windspeed + " km/h";
  shwcde.innerText = "Weather Code: " + weathercode;
  shwtme.innerText = "Time: " + time;
  shwloc.innerText = "Location: " + city.toUpperCase();
  // console.log("temprature = "+temperature + "\n windspeed = " + windspeed + "\n     weathercode = " + weathercode + "\n time = " + time);
}
async function getLogitude(city) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  const longitude = (await geoRes.json()).results[0].longitude;
  //   alert(typeof(longitude));
  return longitude;
}
async function getLatitude(city) {
  const geoRes = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
  );
  const latitude = (await geoRes.json()).results[0].latitude;
  return latitude;
}
