function convertTemperature() {
    let temp = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (temp === "") {
        result.innerHTML = "<p class='error'>Please enter a temperature.</p>";
        return;
    }
    temp = Number(temp);
    let celsius, fahrenheit, kelvin;
    if (unit === "celsius") {
        if (temp < -273.15) {
            result.innerHTML = "<p class='error'>Temperature cannot be below absolute zero (-273.15°C).</p>";
            return;
        }
        celsius = temp;
        fahrenheit = (temp * 9 / 5) + 32;
        kelvin = temp + 273.15;
    }
    else if (unit === "fahrenheit") {
        if (temp < -459.67) {
            result.innerHTML = "<p class='error'>Temperature cannot be below absolute zero (-459.67°F).</p>";
            return;
        }
        fahrenheit = temp;
        celsius = (temp - 32) * 5 / 9;
        kelvin = celsius + 273.15;
    }
    else {
        if (temp < 0) {
            result.innerHTML = "<p class='error'>Temperature cannot be below absolute zero (0 K).</p>";
            return;
        }
        kelvin = temp;
        celsius = temp - 273.15;
        fahrenheit = (celsius * 9 / 5) + 32;
    }
    result.innerHTML = `
        <div class="success">
            <p>🌡 Celsius : <strong>${celsius.toFixed(2)} °C</strong></p>
            <p>🔥 Fahrenheit : <strong>${fahrenheit.toFixed(2)} °F</strong></p>
            <p>❄ Kelvin : <strong>${kelvin.toFixed(2)} K</strong></p>
        </div>
    `;
}