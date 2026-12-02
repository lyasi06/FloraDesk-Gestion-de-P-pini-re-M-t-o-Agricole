import { plants } from "./data.js";

export function displayPlants(list){
    const grid = document.querySelector("#plante-grid");
    const emptyState = document.querySelector("#empty-state");

    grid.innerHTML = "";
    if(list.length === 0){
        emptyState.classList.remove("hidden");
        return;
    }
    emptyState.classList.add("hidden");
    for(let i = 0; i < list.length; i++){
        const plant = list[i];
        let badge = "";
        
        if(plant.quantity <= 5){
            badge = `<span class="absolute top-2 left-2 bg-rose-500 text-white text-xs font-semibold px-2 py-1 rounded shadow">Stock critique</span>`;
        }
        grid.innerHTML += `<article class="bg-white rounded-lg shadow overflow-hidden">
        <div class="relative">
        <img src="${plant.image}" alt="${plant.name}" class="w-full h-40 object-cover">
        ${badge}
        </div>
        <div class="p-4 space-y-1">
        <h3 class="font-bold">${plant.name}</h3>
        <p class="text-sm italic text-gray-500">${plant.scientificName}</p>
        <p class="text-sm">Catégorie : ${plant.category}</p>
        <p class="text-sm">Quantité : ${plant.quantity}</p>
        <p class="text-sm font-semibold">Prix : ${plant.price} DH</p>
        <div class="flex gap-2 pt-2">
        <button type="button" data-id="${plant.id}" class="edit-btn flex-1 bg-green-700 text-white py-1 rounded focus:outline-none focus:ring-2 focus:ring-green-400">Modifier</button>
        <button type="button" data-id="${plant.id}" class="delete-btn flex-1 bg-red-600 text-white py-1 rounded focus:outline-none focus:ring-2 focus:ring-red-400">Supprimer</button>
        </div>
        </div>
        </article>`
    }
}

export function displayKPIs(list){
    const totale = list.length;

    const totaleQuantity = list.reduce(function (somme, plant){
        return somme + plant.quantity;
    }, 0)

    const totaleValue = list.reduce(function (somme, plant){
        return somme + plant.quantity * plant.price;
    }, 0);

    document.querySelector("#kpi-references").textContent = totale;
    document.querySelector("#kpi-quantity").textContent = totaleQuantity;
    document.querySelector("#kpi-value").textContent = totaleValue.toFixed(2) + "DH"
}

//recherch-filtr-sort

const searchInput = document.querySelector("#search-input");
const categoryFilter = document.querySelector("#category-filter");
const sortSelect = document.querySelector("#sort-select");

function filterDisplay(){
    const searchTerm = searchInput.value.trim().toLowerCase();
    const selectCategory = categoryFilter.value;
    const sortValue = sortSelect.value;

    const filtred = plants.filter(plant => {
        const matcheSearch = plant.name.toLowerCase().includes(searchTerm) || plant.scientificName.toLowerCase().includes(searchTerm);
        const matcheCategory = selectCategory === "all" || plant.category === selectCategory;

        return matcheCategory && matcheSearch;
    })
    filtred.sort((a, b)=>{
        if(sortValue === "name-asc"){
            return a.name.localeCompare(b.name);
        }
        else if(sortValue === "name-desc"){
            return b.name.localeCompare(a.name);
        }
        else if(sortValue === "price-asc"){
            return a.price - b.price;
        }
        else if(sortValue === "price-desc"){
            return b.price - a.price;
        }
        else if(sortValue === "quantity-asc"){
            return a.quantity - b.quantity;
        }
        else if(sortValue === "quantity-desc"){
            return b.quantity - a.quantity;
        }
    })
    displayPlants(filtred);
    displayKPIs(filtred);
}

if(searchInput){
    searchInput.addEventListener("input", filterDisplay);
}
if(categoryFilter){
    categoryFilter.addEventListener("change", filterDisplay);
}
if(sortSelect){
    sortSelect.addEventListener("change", filterDisplay);
}