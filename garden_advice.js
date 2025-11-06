// Refactored gardening advice functions

function getSeasonAdvice(season) {
    if (season === "summer") return "Water your plants regularly and provide some shade.\n";
    if (season === "winter") return "Protect your plants from frost with covers.\n";
    return "No advice for this season.\n";
}

function getPlantAdvice(plantType) {
    if (plantType === "flower") return "Use fertiliser to encourage blooms.";
    if (plantType === "vegetable") return "Keep an eye out for pests!";
    return "No advice for this type of plant.";
}

// Hardcoded values for testing
let season = "summer";
let plantType = "flower";

// Generate advice
let advice = getSeasonAdvice(season) + getPlantAdvice(plantType);
console.log(advice);