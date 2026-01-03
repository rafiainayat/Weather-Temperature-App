function checkWeather() {
    let temp = document.getElementById("tempInput").value;
    let body = document.body;
    let message = document.getElementById("message");
    let emoji = document.getElementById("emoji");
    let tempText = document.getElementById("tempText");

    body.className = "";

    if (temp === "" || temp < -18 || temp > 56) {
        message.innerText = "🚫 Please enter temperature between -18°C and 56°C";
        emoji.innerText = "⚠️";
        tempText.innerText = "-- °C";
        return;
    }

    tempText.innerText = temp + " °C";

    if (temp <= 0) {
        body.classList.add("freezing");
        message.innerText = "It's freezing! Stay inside ❄️";
        emoji.innerText = "🥶❄️";
    }
    else if (temp <= 15) {
        body.classList.add("cold");
        message.innerText = "Cold weather! Grab a jacket 🧥";
        emoji.innerText = "🌬️🧥";
    }
    else if (temp <= 30) {
        body.classList.add("pleasant");
        message.innerText = "Perfect weather! Enjoy the day 😊";
        emoji.innerText = "🌤️😎";
    }
    else if (temp <= 45) {
        body.classList.add("hot");
        message.innerText = "It's hot! Drink water 💧";
        emoji.innerText = "🔥😅";
    }
    else {
        body.classList.add("extreme");
        message.innerText = "Extreme heat! You’re melting 🥵";
        emoji.innerText = "☀️🥵";
    }
}
