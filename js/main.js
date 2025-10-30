var weatherRow = document.querySelector(".weatherRow")
var searchInput = document.querySelector(".searchInput")
searchInput.addEventListener("input", function () {
    getWeather(searchInput.value)
})
async function getWeather(location) {
    try {
        var response = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=9d18f42b9fac4d0781b211025252810&q=${location}&days=3`)
        var data = await response.json()
        display(data);
        console.log(data.forecast);

    } catch (error) {
        console.error("Error fetching weather:", error);
    }
}
getWeather("cairo")
function display(data) {
    var city = data.location.name;
    var days = data.forecast.forecastday;
    var cartona = `
    <div class="col-4 px-0">
                        <div class="card first-card border-0">
                            <div class="card-header d-flex justify-content-between">
                                <p class="m-0">${getDayName(days[0].date)}</p>
                                <p class="m-0">${formatDate(days[0].date)}</p>
                            </div>
                            <div class="card-body">
                                <p class="location m-0">${city}</p>
                                <div class="degree">
                                    <div class="num text-white fw-bold">
                                        ${days[0].day.maxtemp_c}<sup>o</sup>c
                                    </div>
                                    <div class="degree-icon">
                                        <img src="https:${days[0].day.condition.icon}" alt="Img">
                                    </div>
                                </div>
                                <div class="custom">${days[0].day.condition.text}</div>
                                <span><i class="fa-solid fa-umbrella me-1"></i>${days[0].day.daily_chance_of_rain}%</span>
                                <span><i class="fa-solid fa-wind me-1"></i>${days[0].day.maxwind_kph}km/h</span>
                                <span><i class="fa-solid fa-compass me-1"></i>${data.current.wind_dir}</span>
                            </div>
                        </div>
                    </div>
                    <div class="col-4 px-0">
                        <div class="card second-card border-0 h-100">
                            <div class="card-header">
                                <p class="m-0">${getDayName(days[1].date)}</p>
                            </div>
                            <div class="card-body d-flex flex-column align-items-center">
                                <div class="degree-icon">
                                    <img src="https:${days[1].day.condition.icon}" alt="icon">
                                </div>
                                <div class="text-white fw-bold fs-4">
                                    ${days[1].day.maxtemp_c}<sup>o</sup>c
                                </div>
                                <span class="m-0">${days[1].day.mintemp_c}<sup>o</sup></span>
                                <div class="custom text-center">${days[1].day.condition.text}</div>

                            </div>
                        </div>
                    </div>
                    <div class="col-4 px-0">
                        <div class="card first-card border-0 h-100">
                            <div class="card-header">
                                <p class="m-0 text-center">${getDayName(days[2].date)}</p>
                            </div>
                            <div class="card-body d-flex flex-column align-items-center">
                                <div class="degree-icon">
                                    <img src="https:${days[2].day.condition.icon}" alt="icon">
                                </div>
                                <div class="text-white fw-bold fs-4">
                                    ${days[2].day.maxtemp_c}<sup>o</sup>c
                                </div>
                                <span class="m-0">${days[2].day.mintemp_c}<sup>o</sup></span>
                                <div class="custom text-center">${days[2].day.condition.text}</div>
                            </div>
                        </div>
                    </div>`
    weatherRow.innerHTML = cartona;
}
function getDayName(dateStr) {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", { weekday: "long" });
}

function formatDate(dateStr) {
    const date = new Date(dateStr);
    return `${date.getDate()} ${date.toLocaleDateString("en-US", { month: "long" })}`;
}