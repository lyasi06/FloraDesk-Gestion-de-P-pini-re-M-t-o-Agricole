import {plants, setPlants} from "./data.js";
function clearErrors(){
document.querySelector("#error-name").textContent = "";
document.querySelector("#error-category").textContent = "";
document.querySelector("#error-exposition").textContent = "";
document.querySelector("#error-quantity").textContent = "";
document.querySelector("#error-price").textContent = "";
document.querySelector("#error-image").textContent = "";

// for(let i = 0; i < error.length; i++){
//     errors[i].textContent = "";
// }
}

export function validateForm(){
    clearErrors();
    let isValid = true;

    const name = document.querySelector("#plant-name").value.trim()
    const category = document.querySelector("#plant-category").value;
    const exportion = document.querySelector("#plant-exposition").value;
    const quantity = document.querySelector("#plant-quantity").value.trim()
    const price = document.querySelector("#plant-price").value.trim()
    const image = document.querySelector("#plant-image").value.trim()

    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^\d+([.,]\d{1,2})?$/;
    const urlImageRegex = /^https?:\/\/[^\s]+$/;

    if(!nameRegex.test(name)){
        document.querySelector("#error-name").textContent = "Nom invalid (2 a 50 lettres).";
        isValid = false
    }

    if(category === ""){
        document.querySelector("#error-category").textContent = "Choisissez une catégorie.";
        isValid = false;
    }
    if(exportion === ""){
        document.querySelector("#error-exposition").textContent = "Choisissez une exposition.";
        isValid = false;
    }
    if(!quantityRegex.test(quantity)){
        document.querySelector("#error-quantity").textContent = "Quantite invalide";
        isValid = false;
    }
    if(!priceRegex.test(price)){
        document.querySelector("#error-price").textContent = "prix invalide";
        isValid = false
    }
    if(image !== "" && !urlImageRegex.test(image)){
        document.querySelector("#error-image").textContent = "URL invalide (doit commnecer par https).";
        isValid = false;
    }
    if(!isValid){
        return null;
    }
    return{
        id: "plt-" + Date.now(),
        name: name,
        scientificName: "Non renseigné",
        category: category,
        exposition: exportion,
        quantity: Number(quantity),
        price: Number(price),
        image: image !== "" ? image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80",
    };
}
export function addPlants(plant){
    plants.push(plant);
    setPlants(plants);
}

export function deletePlant(id){
    const index = plants.findIndex(plant => plant.id == id);

    if(index !== -1){
        plants.splice(index, 1);
        setPlants(plants);
    }
}

export let editingPlantId = null;

export function prepareEdit(id){
    const plant = plants.find(p=> String(p.id)=== String(id));
    if(!plant)
        return;

    document.querySelector("#plant-name").value = plant.name;
    document.querySelector("#plant-category").value = plant.category;
    document.querySelector("#plant-exposition").value = plant.exposition;
    document.querySelector("#plant-quantity").value = plant.quantity;
    document.querySelector("#plant-price").value = plant.price;
    document.querySelector("#plant-image").value = plant.image !== "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80" ? plant.image : "";

    editingPlantId = plant.id;

    document.querySelector("#formulaire-title").textContent = "Modifier la plante";
    document.querySelector("#submit-btn").textContent = "Enregistrer";
}

export function updatePlant(updateData){
    const index = plants.findIndex(p=> String(p.id)=== String(editingPlantId));

    if(index !== -1){
        plants[index] = {
            ...plants[index],
            name: updateData.name,
            category: updateData.category,
            exposition: updateData.exposition,
            quantity: updateData.quantity,
            price: updateData.price,
            image: updateData.image
        };
        setPlants(plants);
    }

    editingPlantId = null;
    document.querySelector("#formulaire-title").textContent = "Ajouter une plante";
    document.querySelector("#submit-btn").textContent = "Ajouter";
}

export function resetForm(){
    editingPlantId = null;
    document.querySelector("#formulaire-title").textContent = "Ajouter une plante";
    document.querySelector("#submit-btn").textContent = "Ajouter";
    clearErrors();
}