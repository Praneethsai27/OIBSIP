function convertTemperature() {
    let temp = document.getElementById("temperature").value;
    let unit = document.getElementById("unit").value;
    let result = document.getElementById("result");

    if (temp === "") {
        result.innerHTML = "Please enter a temperature!";
        return;
    }
    temp = Number(temp);
    let converted;
    switch (unit) {
        case "cToF":
            converted = (temp * 9/5) + 32;
            result.innerHTML = `${converted.toFixed(2)} °F`;
            break;
        case "fToC":
            converted = (temp - 32) * 5/9;
            result.innerHTML = `${converted.toFixed(2)} °C`;
            break;
        case "cToK":
            converted = temp + 273.15;
            result.innerHTML = `${converted.toFixed(2)} K`;
            break;
        case "kToC":
            converted = temp - 273.15;
            result.innerHTML = `${converted.toFixed(2)} °C`;
            break;
        case "fToK":
            converted = (temp - 32) * 5/9 + 273.15;
            result.innerHTML = `${converted.toFixed(2)} K`;
            break;
        case "kToF":
            converted = (temp - 273.15) * 9/5 + 32;
            result.innerHTML = `${converted.toFixed(2)} °F`;
            break;
    }
}