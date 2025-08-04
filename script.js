const quantity = document.querySelector("#quantity");
const userInput = document.querySelector("#user-input");
const from = document.querySelector("#from");
const arrowIcon = document.querySelector("#arrow");
const toUnit = document.querySelector("#toUnit");
const loaderContainer = document.querySelector("#loader-container");
const message = document.querySelector('#msg');
const convertBtn = document.querySelector("#convert-btn");

const unitOptions = {
    mass: ["Gram", "Miligram", "Microgram", "Kilogram", "Tonne", "Pound", "Ounce", "Dalton"],
    length: ["Meter", "Centimeter", "Kilometer", "Milimeter", "Micrometer", "Nanometer", "Inch", "Mile", "Foot", "Angstrom", "Yard"],
    energy: ["Joule", "KiloJoule", "Calorie", "Kilocalorie", "Electronvolt", "Watt-hour", "Kilowatt-hour", "BTU", "Erg"],
    pressure: ["Pascal", "Kilopascal", "Bar", "Millibar", "Atmosphere", "Torr", "PSI"],
    frequency: ["Hertz", "KiloHertz", "MegaHertz", "Gigahertz", "TeraHertz"],
    temperature: ["Celsius", "Fahrenheit", "Kelvin"]
};

quantity.addEventListener("change", () => {
    const selected = quantity.value.trim();
    if(!selected || !unitOptions[selected]) {
        return;
    }
    updateUnitDropdowns(unitOptions[selected]);
});

const updateUnitDropdowns = (units) => {
    from.innerHTML = "";
    toUnit.innerHTML = "";

    units.forEach((unit) => {
        const fromOptions = document.createElement("option");
        const toOptions = document.createElement("option");
        fromOptions.value = toOptions.value = unit;
        fromOptions.textContent = toOptions.textContent = unit;

        from.appendChild(fromOptions);
        toUnit.appendChild(toOptions);
    });

    const selected = quantity.value.trim();
    defaultConversions(selected);
    conversion(selected);
};

const defaultConversions = (selected) => {
    if(selected === "mass") {
        from.value = "Kilogram";
        toUnit.value = "Gram";
    } else if(selected === "length") {
        from.value = "Meter";
        toUnit.value = "Centimeter";
    } else if(selected === "energy") {
        from.value = "KiloJoule";
        toUnit.value = "Joule";
    } else if(selected === "pressure") {
        from.value = "Bar";
        toUnit.value = "Pascal";
    } else if(selected === "frequency") {
        from.value = "MegaHertz";
        toUnit.value = "Hertz"; 
    } else if(selected === "temperature") {
        from.value = "Celsius";
        toUnit.value = "Fahrenheit";
    }
};

const conversion = (quantity) => {
    const fromUnit = from.value.trim();
    const toUnits = toUnit.value.trim();
    const input = parseFloat(userInput.value.trim());
    let result = 0;

    if(isNaN(input) || input < 0) {
        message.textContent = "Please enter a valid number";
        return;
    }

    switch(quantity) {
        case "mass":
            const toGram = {
                "Gram": 1, "Miligram": 0.001, "Microgram": 0.000001, "Kilogram": 1000,
                "Tonne": 1_000_000, "Pound": 453.592, "Ounce": 28.3495, "Dalton": 1.66053906660e-24
            };

            if(!toGram[fromUnit] || !toGram[toUnits]) {
                message.textContent = "Unsupported Conversion";
                return;
            }

            const inputInGram = input * toGram[fromUnit];
            result = inputInGram / toGram[toUnits];
            showResult(input, result, fromUnit, toUnits)
            break;

        case "length":
            const toMeter = {
                "Meter": 1, "Centimeter": 0.01, "Kilometer": 1000, "Milimeter": 0.001,
                "Micrometer": 1e-6, "Nanometer": 1e-9, "Inch": 0.0254, "Mile": 1609.34,
                "Foot": 0.3048, "Yard": 0.9144, "Angstrom": 1e-10
            };

            if(!toMeter[fromUnit] || !toMeter[toUnits]) {
                message.textContent = "Unsupported Conversion";
                return;
            }

            const inputInMeter = input * toMeter[fromUnit];
            result = inputInMeter / toMeter[toUnits];
            showResult(input, result, fromUnit, toUnits);
            break;

        case "energy":
            const toJoule = {
                "Joule": 1, "KiloJoule": 1000, "Calorie": 4.184, "KiloCalorie": 4184,
                "Watt-hour": 3600, "Kilowatt-hour": 3.6e6, "Electronvolt": 1.60218e-19,
                "BTU": 1055.06, "Erg": 1e-7
            };

            if(!toJoule[fromUnit] || !toJoule[toUnits]) {
                message.textContent = "Unsupported Conversion";
                return;
            }

            const inputInJoule = input * toJoule[fromUnit];
            result = inputInJoule / toJoule[toUnits];
            showResult(input, result, fromUnit, toUnits);
            break;
        
        case "pressure":
            const toPascal = {
                "Pascal": 1, "Kilopascal": 1000, "Bar": 1e5, "Millibar": 100,
                "Atmosphere": 101325, "Torr": 133.322, "PSI": 6894.76
            };

            if(!toPascal[fromUnit] || !toPascal[toUnits]) {
                message.textContent = "Unsupported Conversion";
                return;
            }

            const inputInPascal = input * toPascal[fromUnit];
            result = inputInPascal / toPascal[toUnits];
            showResult(input, result, fromUnit, toUnits);
            break;

        case "frequency":
            const toHertz = {
                "Hertz": 1, "KiloHertz": 1e3, "MegaHertz": 1e6, "GigaHertz": 1e9, "TeraHertz": 1e12
            };

            if(!toHertz[fromUnit] || !toHertz[toUnits]) {
                message.textContent = "Unsupported Conversion";
                return;
            }

            const inputInHertz = input * toHertz[fromUnit];
            result = inputInHertz / toHertz[toUnits];
            showResult(input, result, fromUnit, toUnits);;
            break;
        
        case "temperature":
            if(fromUnit === toUnits) {
                result = input;
            } else if(fromUnit === "Celsius" && toUnits === "Fahrenheit") {
                result = (input * 9/5) + 32;
            } else if(fromUnit === "Fahrenheit" && toUnits === "Celsius") {
                result = (input - 32) * 5/9;
            } else if(fromUnit === "Celsius" && toUnits === "Kelvin") {
                result = input + 273.15;
            } else if(fromUnit === "Kelvin" && toUnits === "Celsius") {
                result = input - 273.15;
            } else if(fromUnit === "Fahrenheit" && toUnits === "Kelvin") {
                result = ((input - 32) * 5/9) + 273.15;
            } else if(fromUnit === "Kelvin" && toUnits === "Fahrenheit") {
                result = ((input - 273.15) * 9/5) + 32;
            } else {
                message.textContent = "Unsupported Conversion.";
                return;
            }

            showResult(input, result, fromUnit, toUnits);
            break;
        default: 
            result = input;
    }
};

arrowIcon.addEventListener("click", () => {
    arrowIcon.classList.toggle("rotate")

    let temp = from.value;
    from.value = toUnit.value;
    toUnit.value = temp;

    message.textContent = "";

    const selected = quantity.value.trim();
    conversion(selected);
});

const showResult = (input, result, fromUnit, toUnits) => {
    loaderContainer.style.display = "flex";
    setTimeout(() => {
        message.textContent= `${input} ${fromUnit} = ${result.toFixed(6)} ${toUnits}`;
        loaderContainer.style.display = "none";
    }, 1000);
};

convertBtn.addEventListener("click", () => {
    message.textContent = "";
    const selected = quantity.value.trim();

    if(!selected || !unitOptions[selected]) {
        message.textContent = "Please select a quantity type first.";
        return;
    }

    conversion(selected);
});

window.addEventListener("DOMContentLoaded", () => {
    const selected = quantity.value.trim();
    updateUnitDropdowns(unitOptions[selected]);
});

