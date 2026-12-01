export let plants = [];

export function setPlants(newList){
    plants = newList;
}

export async function loadPlants() {
    try{
    const response = await fetch("data/plants.json");
    if(!response.ok){
        throw new Error("Fichier introvable :" + response.status);
    }
    const data = await response.json();
    console.log(data);
    setPlants(data.plants);
    }catch(error){
        console.error("erreur de chargement :", error);

        const emptyState = document.querySelector("#empty-state");
        emptyState.textContent = "Impossible de charger l'inventaire.";
        emptyState.classList.remove("hidden");
    }
}