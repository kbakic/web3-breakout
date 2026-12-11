// nova palica, vodoravno centrirana, pri dnu canvasa
function createPaddle() {
    return {
        x: (canvas.width - PADDLE_WIDTH) / 2,
        y: canvas.height - PADDLE_BOTTOM_OFFSET - PADDLE_HEIGHT
    };
}

// pomiče palicu lijevo/desno prema pritisnutim tipkama
function movePaddle(paddle, keys, dt) {
    if (keys.left) {
        paddle.x -= PADDLE_SPEED * dt;
    }
    if (keys.right) {
        paddle.x += PADDLE_SPEED * dt;
    }

    // palica ne smije izaći iz canvasa
    if (paddle.x < 0) {
        paddle.x = 0;
    }
    if (paddle.x > canvas.width - PADDLE_WIDTH) {
        paddle.x = canvas.width - PADDLE_WIDTH;
    }
}

// crta palicu s 3D rubom
function drawPaddle(paddle) {
    drawBeveledRect(paddle.x, paddle.y, PADDLE_WIDTH, PADDLE_HEIGHT, PADDLE_COLOR);
}
