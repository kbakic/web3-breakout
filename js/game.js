// canvas i kontekst za crtanje
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// stanje igre: "start", "playing", "gameOver" ili "win"
let gameState = "start";

// vrijeme prošlog framea (ms)
let lastTime = 0;

// cigle, palica i loptica (stvaraju se kad igra krene)
let bricks = [];
let paddle = null;
let ball = null;

// bodovi u ovoj igri
let score = 0;

// rekord iz localStorage, 0 ako ga još nema
let highScore = Number(localStorage.getItem(HIGH_SCORE_KEY)) || 0;

// koje su strelice trenutno pritisnute
const keys = {
    left: false,
    right: false
};

// oboji cijeli canvas u crno
function clearScreen() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}

// početni ekran
function drawStartScreen() {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    // naslov na sredini canvasa
    drawText("BREAKOUT", centerX, centerY, "bold 36px Verdana", "white", "center", "middle");

    // uputa 10 px ispod naslova (36 / 2 je pola visine naslova)
    const subtitleY = centerY + 36 / 2 + 10;
    drawText("Press SPACE to begin", centerX, subtitleY, "italic bold 18px Verdana", "white", "center", "top");
}

// bodovi gore lijevo, rekord gore desno
function drawHud() {
    // bodovi 20 px od lijevog ruba
    drawText("Score: " + score, 20, 20, HUD_FONT, "white", "left", "top");
    // rekord 100 px od desnog ruba
    drawText("High score: " + highScore, canvas.width - 100, 20, HUD_FONT, "white", "right", "top");
}

// poruka na sredini kad igra završi
function drawEndMessage(text) {
    drawText(text, canvas.width / 2, canvas.height / 2, END_FONT, END_COLOR, "center", "middle");
}

// dodaje bod i sprema rekord ako je oboren
function addPoint() {
    score++;
    if (score > highScore) {
        highScore = score;
        // spremi novi rekord
        localStorage.setItem(HIGH_SCORE_KEY, highScore);
    }
}

// pomiče sve u igri, dt je vrijeme od prošlog framea u sekundama
function update(dt) {
    // pomakni palicu i lopticu
    movePaddle(paddle, keys, dt);
    moveBall(ball, dt);

    // sudari sa zidovima, palicom i ciglama
    bounceOffWalls(ball);
    bounceOffPaddle(ball, paddle);
    if (bounceOffBricks(ball, bricks)) {
        addPoint();
    }

    // sve cigle su razbijene
    if (score === BRICK_COUNT) {
        gameState = "win";
        soundWin();
    }
    // loptica je ispala kroz dno
    else if (ball.y > canvas.height) {
        gameState = "gameOver";
        soundGameOver();
    }
}

// crta ekran ovisno o stanju igre
function draw() {
    clearScreen();
    if (gameState === "start") {
        drawStartScreen();
    } else {
        // cigle, palica, loptica i bodovi
        drawBricks(bricks);
        drawPaddle(paddle);
        drawBall(ball);
        drawHud();

        // na kraju igre poruka ide preko zadnjeg framea
        if (gameState === "gameOver") {
            drawEndMessage("GAME OVER");
        } else if (gameState === "win") {
            drawEndMessage("YOU WIN!");
        }
    }
}

// nova igra
function startGame() {
    // stvori cigle, palicu i lopticu
    bricks = createBricks();
    paddle = createPaddle();
    ball = createBall(paddle);
    score = 0;
    gameState = "playing";
}

// glavna petlja, preglednik je zove svaki frame s trenutnim vremenom (ms)
function gameLoop(timestamp) {
    // vrijeme od prošlog framea u sekundama
    let dt = (timestamp - lastTime) / 1000;
    lastTime = timestamp;
    if (dt > MAX_FRAME_TIME) {
        dt = MAX_FRAME_TIME;
    }

    // igra se miče samo dok traje
    if (gameState === "playing") {
        update(dt);
    }
    draw();

    // zovi petlju opet u sljedećem frameu
    requestAnimationFrame(gameLoop);
}

// tipka pritisnuta: SPACE pokreće igru, strelice i A/D miču palicu
document.addEventListener("keydown", function (event) {
    if (event.code === "Space") {
        // da se stranica ne skrola
        event.preventDefault();
        if (gameState === "start") {
            // zvuk tek sad jer je igrač pritisnuo tipku
            initSound();
            soundStart();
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

// tipka puštena: palica staje
document.addEventListener("keyup", function (event) {
    if (event.code === "ArrowLeft" || event.code === "KeyA") {
        keys.left = false;
    }
    if (event.code === "ArrowRight" || event.code === "KeyD") {
        keys.right = false;
    }
});

// pokreni petlju
requestAnimationFrame(gameLoop);
