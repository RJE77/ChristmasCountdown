const christmas = new Date(2026, 11, 25);

// CHRISTMAS COUNTDOWN
function updateCountdown() {
    const remaining = christmas - new Date();

    if (remaining <= 0) {
        document.getElementById("countdown").innerText =
            "Merry Christmas!";
        document.getElementById("message").innerText =
            "Enjoy your Christmas!";
        return;
    }

    const days = Math.floor(remaining / 86400000);
    const hours = Math.floor(remaining / 3600000) % 24;
    const minutes = Math.floor(remaining / 60000) % 60;
    const seconds = Math.floor(remaining / 1000) % 60;

    document.getElementById("countdown").innerText =
        `${days} Days, ${hours} Hours, ${minutes} Minutes, ${seconds} Seconds`;

    const message = document.getElementById("message");

    if (days >= 3) {
        message.innerText = "Relax! You still have time... or do you?";
    } else if (days >= 1) {
        message.innerText = "Oh shit! Better finish that shopping!";
    } else {
        message.innerText = "PANIC MODE! Santa is almost here!";
    }
}

updateCountdown();
setInterval(updateCountdown, 1000);

// SNOWFALL
for (let i = 0; i < 40; i++) {
    const snowflake = document.createElement("div");
    snowflake.className = "snowflake";
    snowflake.innerText = "❄";
    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.animationDuration =
        (Math.random() * 5 + 5) + "s";
    snowflake.style.animationDelay =
        Math.random() * 5 + "s";

    document.body.appendChild(snowflake);
}

// SHOPPING BUTTON
function showShopping() {
    const shopping = document.getElementById("shopping");
    shopping.hidden = !shopping.hidden;
}

// SANTA ANIMATION
function startSanta() {
    const santa = document.createElement("div");
    santa.className = "santa-flight";
    santa.innerText = "🎅🛷 🦌🦌🦌 HO HO HO!";
    document.body.appendChild(santa);

    setInterval(function() {
        const present = document.createElement("div");
        const position = santa.getBoundingClientRect();

        present.className = "falling-present";
        present.innerText = "🎁";
        present.style.left =
            position.left + position.width / 2 + "px";
        present.style.top = position.bottom + "px";

        document.body.appendChild(present);
        setTimeout(() => present.remove(), 5000);
    }, 1500);
}

const today = new Date();

if (today.getMonth() === 11 && today.getDate() === 24) {
    startSanta();
}

// PANIC METER
function getPanicLevel() {
    const hours = (christmas - new Date()) / 3600000;

    if (hours <= 0) return 0;
    if (hours <= 12) return 100;
    if (hours <= 24) return 90;
    if (hours <= 48) return 75;
    if (hours <= 96) return 50;

    return 25;
}

function updatePanicMeter() {
    const panic = getPanicLevel();
    const meter = document.getElementById("panicMeter");

    meter.value = panic;

    document.getElementById("panicPercent").innerText =
        panic + "% PANIC";

    meter.style.accentColor =
        panic >= 75 ? "red" :
        panic >= 50 ? "orange" : "limegreen";
}

updatePanicMeter();
setInterval(updatePanicMeter, 1000);

// ORIGINAL SUSPENSE MUSIC
let audioContext;
let musicPlaying = false;
let musicTimer;
let musicStart;

function playPulse() {
    if (!musicPlaying) return;

    const panic = getPanicLevel();

    if (panic === 0) {
        toggleMusic();
        return;
    }

    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    const now = audioContext.currentTime;

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(180, now);
    oscillator.frequency.exponentialRampToValueAtTime(
        75, now + 0.3
    );

    volume.gain.setValueAtTime(0.1, now);
    volume.gain.exponentialRampToValueAtTime(
        0.001, now + 0.35
    );

    oscillator.connect(volume);
    volume.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.4);

    const elapsed = (Date.now() - musicStart) / 1000;
    const buildup = Math.min(elapsed / 15, 1);

    const delay = Math.max(
        220, 1400 - panic * 7 - buildup * 400
    );

    musicTimer = setTimeout(playPulse, delay);
}

async function toggleMusic() {
    const button = document.getElementById("musicButton");

    if (musicPlaying) {
        musicPlaying = false;
        clearTimeout(musicTimer);
        button.innerText = "🔊 Play Panic Music";
    } else {
        if (getPanicLevel() === 0) return;

        audioContext = audioContext ||
            new (window.AudioContext || window.webkitAudioContext)();

        await audioContext.resume();

        musicPlaying = true;
        musicStart = Date.now();

        button.innerText = "🔇 Mute Panic Music";

        playPulse();
    }
}
