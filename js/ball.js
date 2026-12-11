// nova loptica na sredini palice; kreće gore lijevo ili gore desno pod 45°
function createBall(paddle) {
    // nasumično -1 (lijevo) ili 1 (desno)
    const direction = Math.random() < 0.5 ? -1 : 1;

    // pod 45° su vodoravna i okomita brzina jednake: brzina / √2
    const component = INITIAL_BALL_SPEED / Math.SQRT2;

    return {
        x: paddle.x + PADDLE_WIDTH / 2 - BALL_SIZE / 2,
        y: paddle.y - BALL_SIZE,
        vx: direction * component, // vodoravna brzina (px/s), + je desno
        vy: -component             // okomita brzina (px/s), - je gore
    };
}

// pomak loptice za jedan frame
function moveBall(ball, dt) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
}

// odbijanje od lijevog, desnog i gornjeg ruba canvasa
function bounceOffWalls(ball) {
    if (ball.x < 0) {
        ball.x = 0;
        ball.vx = Math.abs(ball.vx); // sad ide desno
    }
    if (ball.x + BALL_SIZE > canvas.width) {
        ball.x = canvas.width - BALL_SIZE;
        ball.vx = -Math.abs(ball.vx); // sad ide lijevo
    }
    if (ball.y < 0) {
        ball.y = 0;
        ball.vy = Math.abs(ball.vy); // sad ide dolje
    }
}

// crta lopticu kao mali kvadrat s 3D rubom
function drawBall(ball) {
    drawBeveledRect(ball.x, ball.y, BALL_SIZE, BALL_SIZE, BALL_COLOR);
}
