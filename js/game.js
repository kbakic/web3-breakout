// canvas element i 2D kontekst za crtanje
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// trenutno stanje igre: "start", "playing", "gameOver" ili "win"
let gameState = "start";

// vrijeme prethodnog framea (ms), za računanje dt
let lastTime = 0;

// cijeli canvas obojamo u crno
function clearScreen() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// početni ekran: BREAKOUT na sredini, ispod njega uputa
function drawStartScreen() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // sredina teksta (baseline "middle") je točno na sredini canvasa
    drawText("BREAKOUT", centerX, centerY, "bold 36px Verdana", "white", "center", "middle");

    // donji rub naslova je pola visine fonta (36 / 2) ispod sredine,
    // a uputa počinje 10 px niže (baseline "top")
    const subtitleY = centerY + 36 / 2 + 10;
    drawText("Press SPACE to begin", centerX, subtitleY, "italic bold 18px Verdana", "white", "center", "top");
}

// pomicanje objekata igre; dt je proteklo vrijeme u sekundama
function update(dt) {
    // za sada se ništa ne miče
}

// crtanje cijelog ekrana ovisno o stanju igre
function draw() {
    clearScreen();
    if (gameState === "start") {
        drawStartScreen();
    }
}

// glavna petlja: preglednik je poziva prije svakog osvježavanja ekrana
// i predaje joj trenutno vrijeme u ms
function gameLoop(timestamp) {
    let dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    if (dt > MAX_FRAME_TIME) {
        dt = MAX_FRAME_TIME;
    }

    if (gameState === "playing") {
        update(dt);
    }
    draw();

    // traži sljedeći frame, tako petlja traje
    requestAnimationFrame(gameLoop);
}

// SPACE pokreće igru s početnog ekrana
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        // inače bi razmaknica skrolala stranicu
        event.preventDefault();
        if (gameState === "start") {
            gameState = "playing";
        }
    }
});

// pokretanje petlje
requestAnimationFrame(gameLoop);
