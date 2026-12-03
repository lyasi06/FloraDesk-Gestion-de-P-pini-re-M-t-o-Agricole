import {plants, loadPlants} from "./data.js";
import {filterDisplay} from "./render.js";
import {validateForm, addPlants, deletePlant, prepareEdit, updatePlant, editingPlantId, resetForm} from "./crud.js";
import { loadWeather } from "./weather.js";

async function init() {
    await loadPlants();
     const savedWeather = localStorage.getItem("floradesk_last_weather");
    if (savedWeather) {
        const weather = JSON.parse(savedWeather);
        document.querySelector("#weather-temp").textContent = weather.temperature_2m + " °C";
        document.querySelector("#weather-wind").textContent = weather.wind_speed_10m + " km/h";
        document.querySelector("#weather-rain").textContent = weather.precipitation + " mm";
        document.querySelector("#weather-advice").textContent = weather.precipitation > 0 ? "Risque de pluie : réduire l'arrosage." : "Forte chaleur : surveiller l'hydratation.";
        document.querySelector("#weather-result").classList.remove("hidden");
    }
    console.log(plants.length);
    // displayPlants(plants);
    // displayKPIs(plants);
    filterDisplay();
    
}
const form = document.querySelector("#plant-form");


const modal = document.querySelector("#plant-modal");
const openModalBtn = document.querySelector("#open-modal-btn");
const closeModalBtn = document.querySelector("#close-modal-btn");

if(openModalBtn){
    openModalBtn.addEventListener("click", function(){
        resetForm();
        form.reset();
        if(modal) modal.classList.remove("hidden");
    });
}


function closeModal() {
    if(modal) modal.classList.add("hidden");
    resetForm();
    form.reset();
}

if(closeModalBtn){
    closeModalBtn.addEventListener("click", closeModal);
}

form.addEventListener("submit", function(event){
    event.preventDefault();

    const newPlant = validateForm();

    if(newPlant !== null){
        // addPlants(newPlant);
        // displayPlants(plants);
        // displayKPIs(plants);
        // form.reset();
        if(editingPlantId !== null){
            updatePlant(newPlant);
        }
        else{
            addPlants(newPlant);
        }
        // displayKPIs(plants);
        // displayPlants(plants);
        filterDisplay();
        form.reset();
        
        if(modal){
            modal.classList.add("hidden");
        }
    }
    
})

const cancelBtn = document.querySelector("#cancel-btn");
if(cancelBtn){
    cancelBtn.addEventListener("click", function(){
        resetForm();
        if(modal){
            modal.classList.add("hidden");
        }
    })
}


const grid = document.querySelector("#plante-grid");

grid.addEventListener("click", function(event){
    console.log(event.target)
    if(event.target.classList.contains("delete-btn")){
        const plantId = event.target.getAttribute("data-id");
        console.log(plantId);

        const confirmation = confirm("are you sur you want to delete this plants?");

        if(confirmation){
            deletePlant(plantId);
            // displayPlants(plants);
            // displayKPIs(plants);
            filterDisplay();
            
        }
    }

    if(event.target.classList.contains("edit-btn")){
        const plantId = event.target.getAttribute("data-id");
        prepareEdit(plantId);

        // window.scrollTo({ top: document.body.scrollHeight, behavio: 'smooth'})
        
        if(modal) modal.classList.remove("hidden");
    }
})
init();

// meteo

const weatherResult = document.querySelector("#weather-result");
const weatherLoader = document.querySelector("#weather-loader");
const weatherError = document.querySelector("#weather-error");
const citySelect = document.querySelector("#city-select");
const cityBtn = document.querySelector("#city-btn");

const cityOrder = ["Safi", "Rabat", "Youssoufia", "Nador", "Casablanca", "Agadir", "Marrakech", "Meknès"];

//localSotrage
const savedCity = localStorage.getItem("floradesk_last_city");
if(savedCity && citySelect){
    citySelect.value = savedCity;
}

cityBtn.addEventListener("click", async ()=>{
    const cityName = citySelect.value;
    const cityIndex = cityOrder.indexOf(cityName);
    // Mli t-tla3 l'meteo, sauvagiha f localStorage
    localStorage.setItem("floradesk_last_city", cityName);
    
    weatherLoader.classList.remove("hidden");
    weatherError.classList.add("hidden");
    weatherResult.classList.add("hidden");
    
    try{
        const weatherArray = await loadWeather();
        const weather = weatherArray[cityIndex].current;
        
        localStorage.setItem("floradesk_last_weather", JSON.stringify(weather));

        document.querySelector("#weather-temp").textContent = weather.temperature_2m + " °C";
        document.querySelector("#weather-wind").textContent = weather.wind_speed_10m + " km/h";
        document.querySelector("#weather-rain").textContent = weather.precipitation + "mm";
        document.querySelector("#weather-advice").textContent = weather.precipitation > 0 ? "Risque de pluie : réduire l'arrosage." : "Forte chaleur : surveiller l'hydratation.";

        weatherResult.classList.remove("hidden");
    }catch(e){
        weatherError.textContent = "Erreur meteo: " + e.message;
        weatherError.classList.remove("hidden");
    }finally{
        weatherLoader.classList.add("hidden");
    }
})



