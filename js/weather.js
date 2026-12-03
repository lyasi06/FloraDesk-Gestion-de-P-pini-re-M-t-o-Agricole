export async function loadWeather(){
    const url = "https://api.open-meteo.com/v1/forecast?latitude=32.2994,34.0132,32.2463,35.1681,33.5883,30.4202,31.6342,33.8935&longitude=-9.2372,-6.8326,-8.5294,-2.9335,-7.6114,-9.5982,-7.9999,-5.5473&daily=uv_index_max&hourly=temperature_2m&current=temperature_2m,relative_humidity_2m,precipitation,wind_speed_10m";

    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    if(!response.ok)
        throw new Error("Erreur de chargement meteo");
    return data;
} 