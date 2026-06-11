async function getWeather() {

const city = document.getElementById("city").value;

const apiKey = "YOUR_API_KEY";

const url =
`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

try{

const response = await fetch(url);

if(!response.ok){
throw new Error("City Not Found");
}

const data = await response.json();

document.getElementById("cityName").innerHTML = data.name;
document.getElementById("temp").innerHTML = data.main.temp;
document.getElementById("humidity").innerHTML = data.main.humidity;
document.getElementById("wind").innerHTML = data.wind.speed;
document.getElementById("status").innerHTML = "";

}

catch(error){

document.getElementById("status").innerHTML =
"Unable to fetch weather data.";

}

}