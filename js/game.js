// canvas element i 2D kontekst za crtanje
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// trenutno stanje igre: "start", "playing", "gameOver" ili "win"
let gameState = "start";

// vrijeme prethodnog framea (ms), za računanje dt
let lastTime = 0;

// sve cigle u igri (popuni se kad igra krene)
let bricks = [];

// palica igrača (stvori se kad igra krene)
let paddle = null;

// loptica (stvori se kad igra krene)
let ball = null;

// trenutni broj bodova (1 razbijena cigla = 1 bod)
let score = 0;

// koje su tipke za kretanje trenutno pritisnute
const keys = {
    left: false,
    right: false
};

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
    movePaddle(paddle, keys, dt);
    moveBall(ball, dt);
    bounceOffWalls(ball);
    bounceOffPaddle(ball, paddle);
    if (bounceOffBricks(ball, bricks)) {
        score++;
    }
}

// crtanje cijelog ekrana ovisno o stanju igre
function draw() {
    clearScreen();
    if (gameState === "start") {
        drawStartScreen();
    } else {
        drawBricks(bricks);
        drawPaddle(paddle);
        drawBall(ball);
    }
}

// priprema objekata i prelazak u stanje igranja
function startGame() {
    bricks = createBricks();
    paddle = createPaddle();
    ball = createBall(paddle);
    score = 0;
    gameState = "playing";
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

// pritisak tipke: SPACE pokreće igru, strelice i A/D pomiču palicu
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        // inače bi razmaknica skrolala stranicu
        event.preventDefault();
        if (gameState === "start") {
            startGame();
        }
    }
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        event.preventDefault();
        keys.left = true;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
        event.preventDefault();
        keys.right = true;
    }
});

// otpuštanje tipke zaustavlja kretanje u tom smjeru
document.addEventListener("keyup", function (event) {
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        keys.left = false;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
        keys.right = false;
    }
});

// pokretanje petlje
requestAnimationFrame(gameLoop);
