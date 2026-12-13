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

// preklapaju li se dva pravokutnika (a i b)?
// ne preklapaju se samo ako je jedan cijeli lijevo, desno, iznad ili ispod drugoga
function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw &&
           ax + aw > bx &&
           ay < by + bh &&
           ay + ah > by;
}

// odbijanje od palice: samo dok loptica pada, da se ne "zalijepi" za palicu
function bounceOffPaddle(ball, paddle) {
    if (ball.vy > 0 &&
        rectsOverlap(ball.x, ball.y, BALL_SIZE, BALL_SIZE,
                     paddle.x, paddle.y, PADDLE_WIDTH, PADDLE_HEIGHT)) {
        ball.y = paddle.y - BALL_SIZE; // vrati je na vrh palice
        ball.vy = -Math.abs(ball.vy);  // sad ide gore
    }
}

// ubrzava lopticu za CORNER_SPEEDUP, najviše do MAX_BALL_SPEED;
// vx i vy množimo istim faktorom pa smjer ostaje isti
function speedUpBall(ball) {
    const speed = Math.hypot(ball.vx, ball.vy);
    const newSpeed = Math.min(speed * CORNER_SPEEDUP, MAX_BALL_SPEED);
    const factor = newSpeed / speed;
    ball.vx *= factor;
    ball.vy *= factor;
}

// sudar s ciglama: pogođena cigla nestaje, loptica se odbija.
// vraća true ako je neka cigla pogođena (za bodove)
function bounceOffBricks(ball, bricks) {
    for (const brick of bricks) {
        if (!brick.alive) {
            continue;
        }
        if (!rectsOverlap(ball.x, ball.y, BALL_SIZE, BALL_SIZE,
                          brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT)) {
            continue;
        }

        brick.alive = false;

        // koliko je loptica "ušla" u ciglu po x i po y
        const overlapX = Math.min(ball.x + BALL_SIZE, brick.x + BRICK_WIDTH) - Math.max(ball.x, brick.x);
        const overlapY = Math.min(ball.y + BALL_SIZE, brick.y + BRICK_HEIGHT) - Math.max(ball.y, brick.y);

        if (Math.abs(overlapX - overlapY) < CORNER_TOLERANCE) {
            // otprilike jednako: udar u kut, odbija se natrag i ubrzava
            ball.vx = -ball.vx;
            ball.vy = -ball.vy;
            speedUpBall(ball);
        } else if (overlapX < overlapY) {
            // usko i visoko preklapanje: udar sa strane
            ball.vx = -ball.vx;
        } else {
            // plitko i široko preklapanje: udar odozgo ili odozdo
            ball.vy = -ball.vy;
        }

        // najviše jedna cigla po frameu
        return true;
    }
    return false;
}

// crta lopticu kao mali kvadrat s 3D rubom
function drawBall(ball) {
    drawBeveledRect(ball.x, ball.y, BALL_SIZE, BALL_SIZE, BALL_COLOR);
}
