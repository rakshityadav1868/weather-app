const inputtext = document.querySelector(".search-input");
const button = document.querySelector(".search-button");
const weatherinfodiv = document.querySelector(".weather-card");

const weather = async (city) => {
  let p = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=37aebf5b15fda64a131bc83385af2ed3&units=metric`
  );
  let response = await p.json();
  return response;
};
const mainfunc = async () => {
  let data = await weather("Delhi");
  console.log(data);
};
mainfunc();

button.addEventListener("click", async () => {
  const city = inputtext.value;
  let data = await weather(city);
  console.log(data);

  weatherinfodiv.innerHTML = `
  <h2>${data.name}</h2>
  <p>🌡️ Temperature: ${data.main.temp}°C</p>
  <p>🌤️ Weather: ${data.weather[0].description}</p>
  <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
  `;
});
