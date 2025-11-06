
// Provides gardening advice based on season and plant type

// Returns advice for the given season
function getSeasonAdvice(season) {
    if (season === "summer") return "Water your plants regularly and provide some shade.\n";
    if (season === "winter") return "Protect your plants from frost with covers.\n";
    return "No advice for this season.\n";
}

// Returns advice for the given plant type
function getPlantAdvice(plantType) {
    if (plantType === "flower") return "Use fertiliser to encourage blooms.";
    if (plantType === "vegetable") return "Keep an eye out for pests!";
    return "No advice for this type of plant.";
}

// Hardcoded test values (can be replaced with user input)
let season = "summer";
let plantType = "flower";

// Combine advice
let advice = getSeasonAdvice(season) + getPlantAdvice(plantType);

// Output advice to console
console.log(advice);