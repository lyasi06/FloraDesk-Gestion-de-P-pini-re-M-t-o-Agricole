import {plants} from "./data.js";
function clearErrors(){
document.querySelector("#error-name").textContent = "";
document.querySelector("#error-category").textContent = "";
document.querySelector("#error-exposition").textContent = "";
document.querySelector("#error-quantity").textContent = "";
document.querySelector("#error-price").textContent = "";
document.querySelector("#error-image").textContent = "";

for(let i = 0; i < errors.length; i++){
    errors[i].textContent = "";
}
}

export function validateForm(){
    clearErrors();
    let isValid = true;

    const name = document.querySelector("#plant-name").value.trim().toLowerCase();
    const category = document.querySelector("#plant-category").value;
    const exportion = document.querySelector("#plant-exposition").value;
    const quantity = document.querySelector("#plant-quantity").value.trim().toLowerCase();
    const price = document.querySelector("#plant-price").value.trim().toLowerCase();
    const image = document.querySelector("#plant-image").value.trim().toLowerCase();

    const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ][A-Za-zÀ-ÖØ-öø-ÿ' -]{1,39}$/;
    const quantityRegex = /^\d+$/;
    const priceRegex = /^\d+([.,]\d{1,2})?$/;
    const urlImageRegex = /^https?:\/\/\S+\.(jpe?g|png|webp|gif|svg)$/i;

    if(!nameRegex.test(name)){
        document.querySelector("error-name").textContent = "Nom invalid (2 a 50 lettres).";
        isValid = false
    }

    if(category === ""){
        document.querySelector("#error-ctaegory").textContent = "Choisissez une catégorie.";
        isValid = false;
    }
    if(exportion === ""){
        document.querySelector("#error-exposition").textContent = "Choisissez une exposition.";
        isValid = false;
    }
    if(!quantityRegex.test(quantity)){
        document.querySelector("#erro-quantity").textContent = "Quantite invalide";
        isValid = false;
    }
    if(!priceRegex.test(price)){
        document.querySelector("#error-price").textContent = "prix invalide";
        isValid = false
    }
    if(image !== "" && !urlImageRegex.test(image)){
        document.querySelector("#error-image").textContent = "URL invalide (doit commnecer par http).";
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
        image: image !== "" ? image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"
    };
}
export function addPlants(plant){
    plants.push(plant);
}