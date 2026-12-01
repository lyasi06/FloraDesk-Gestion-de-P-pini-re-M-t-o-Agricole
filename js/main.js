import {plants, loadPlants} from "./data.js";
import {displayKPIs, displayPlants } from "./render.js";
import {validateForm, addPlants} from "./crud.js";

async function init() {
    await loadPlants();
    console.log(plants.length);
    displayPlants(plants);
    displayKPIs(plants);
}
const form = document.querySelector("#plant-form");

form.addEventListener("submit", function(event){
    event.preventDefault();

    const newPlant = validateForm();

    if(newPlant !== null){
        addPlants(newPlant);
        displayPlants(plants);
        displayKPIs(plants);
        form.reset();
    }
})
init();