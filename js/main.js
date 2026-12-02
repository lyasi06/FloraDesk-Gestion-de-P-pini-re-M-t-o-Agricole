import {plants, loadPlants} from "./data.js";
import {filterDisplay} from "./render.js";
import {validateForm, addPlants, deletePlant, prepareEdit, updatePlant, editingPlantId, resetForm} from "./crud.js";

async function init() {
    await loadPlants();
    console.log(plants.length);
    // displayPlants(plants);
    // displayKPIs(plants);
    filterDisplay();
}
const form = document.querySelector("#plant-form");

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
    }
    
})

const cancelBtn = document.querySelector("#cancel-btn");
if(cancelBtn){
    cancelBtn.addEventListener("click", function(){
        resetForm();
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

        window.scrollTo({ top: document.body.scrollHeight, behavio: 'smooth'})
    }
})
init();