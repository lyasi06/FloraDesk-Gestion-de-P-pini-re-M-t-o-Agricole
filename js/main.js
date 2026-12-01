import {plants, loadPlants} from "./data.js";
import {displayKPIs, displayPlants } from "./render.js";
import {validateForm, addPlants} from "./crud.js";

async function init() {
    await loadPlants();
    console.log(plants.length);
    displayPlants(plants);
    displayKPIs(plants);
}
init();