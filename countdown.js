const christmas = new Date(2026, 11, 25);

function updateCountdown() {

    const now = new Date();
    const remaining = christmas - now;
    const message = document.getElementById("message");

    if (remaining <= 0) {
        document.getElementById("countdown").innerText =
            "Merry Christmas!";
        message.innerText = "Enjoy your Christmas!";
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor(remaining / 3600000) % 24;
    const minutes = Math.floor(remaining / 60000) % 60;
    const seconds = Math.floor(remaining / 1000) % 60;

    document.getElementById("countdown").innerText =
        `${days} Days, ${hours} Hours, ${minutes} Minutes, ${seconds} Seconds`;

    if (days >= 3) {
        message.innerText = "Relax! You still have time... or do you?";
    }
    else if (days >= 1) {
        message.innerText = "Oh shit! Better finish that shopping!";
    }
    else {
        message.innerText = "PANIC MODE! Santa is almost here!";
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

for (let i = 0; i < 40; i++) {

    const snowflake = document.createElement("div");

    snowflake.innerText = "❄";
    snowflake.className = "snowflake";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration = 
        (Math.random() * 5 + 5) + "s";

    snowflake.style.animationDelay =
        Math.random() * 5 + "s";

    document.body.appendChild(snowflake);
}


function showShopping() {
    const shopping = document.getElementById("shopping");
    shopping.hidden = !shopping.hidden;
}


function startSanta() {

    const santa = document.createElement("div");

    santa.className = "santa-flight";
    santa.innerText = "🎅🛷 🦌🦌🦌 HO HO HO!";

    document.body.appendChild(santa);

    setInterval(function() {

        const present = document.createElement("div");

        present.className = "falling-present";
        present.innerText = "🎁";

        const position = santa.getBoundingClientRect();

        present.style.left = position.left + 
            position.width / 2 + "px";

        present.style.top = position.bottom + "px";

        document.body.appendChild(present);

        setTimeout(() => present.remove(), 5000);

    }, 1500);
}

const today = new Date();

if (today.getMonth() === 11 && today.getDate() === 24) {
    startSanta();
}
