// Tableau qui contient toutes les plantes en mémoire.
export let plants = [];

export function setPlants(newList){
    plants = newList;
    //local storage
    localStorage.setItem("floradesk_plants", JSON.stringify(plants));
}
//charge les plantes au démarrage de l'application.
export async function loadPlants() {
    const savePlants = localStorage.getItem("floradesk_plants");

    if(savePlants){
        plants = JSON.parse(savePlants);
    }
    else{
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
}