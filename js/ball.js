// nova loptica na sredini palice, ide gore lijevo ili gore desno pod 45°
function createBall(paddle) {
    // -1 je lijevo, 1 je desno
    const direction = Math.random() < 0.5 ? -1 : 1;

    // pod 45° su vx i vy jednaki, a ukupna brzina mora ostati ista pa dijelimo s √2
    const component = INITIAL_BALL_SPEED / Math.SQRT2;

    return {
        x: paddle.x + PADDLE_WIDTH / 2 - BALL_SIZE / 2,
        y: paddle.y - BALL_SIZE,
        vx: direction * component, // + je desno
        vy: -component             // - je gore
    };
}

// pomiče lopticu za jedan frame
function moveBall(ball, dt) {
    ball.x += ball.vx * dt;
    ball.y += ball.vy * dt;
}

// odbijanje od lijevog, desnog i gornjeg ruba
function bounceOffWalls(ball) {
    if (ball.x < 0) {
        ball.x = 0;
        ball.vx = Math.abs(ball.vx); // sad ide desno
        soundWall();
    }
    if (ball.x + BALL_SIZE > canvas.width) {
        ball.x = canvas.width - BALL_SIZE;
        ball.vx = -Math.abs(ball.vx); // sad ide lijevo
        soundWall();
    }
    if (ball.y < 0) {
        ball.y = 0;
        ball.vy = Math.abs(ball.vy); // sad ide dolje
        soundWall();
    }
}

// provjerava preklapaju li se dva pravokutnika
// (ne preklapaju se samo ako je jedan cijeli lijevo, desno, iznad ili ispod drugog)
function rectsOverlap(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw &&
           ax + aw > bx &&
           ay < by + bh &&
           ay + ah > by;
}

// odbijanje od palice, samo dok loptica pada
function bounceOffPaddle(ball, paddle) {
    // dodiruje li loptica palicu
    if (ball.vy > 0 &&
        rectsOverlap(ball.x, ball.y, BALL_SIZE, BALL_SIZE,
                     paddle.x, paddle.y, PADDLE_WIDTH, PADDLE_HEIGHT)) {
        ball.y = paddle.y - BALL_SIZE; // stavi je na vrh palice
        ball.vy = -Math.abs(ball.vy);  // sad ide gore
        soundPaddle();
    }
}

// ubrzava lopticu, ali ne preko MAX_BALL_SPEED
// vx i vy se množe istim brojem pa smjer ostaje isti
function speedUpBall(ball) {
    // trenutna brzina
    const speed = Math.hypot(ball.vx, ball.vy);
    // nova brzina, najviše MAX_BALL_SPEED
    const newSpeed = Math.min(speed * CORNER_SPEEDUP, MAX_BALL_SPEED);
    const factor = newSpeed / speed;
    ball.vx *= factor;
    ball.vy *= factor;
}

// sudar s ciglama: cigla nestaje, loptica se odbija
// vraća true ako je pogođena cigla
function bounceOffBricks(ball, bricks) {
    for (const brick of bricks) {
        if (!brick.alive) {
            continue;
        }
        // preskoči ciglu ako je loptica ne dodiruje
        if (!rectsOverlap(ball.x, ball.y, BALL_SIZE, BALL_SIZE,
                          brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT)) {
            continue;
        }

        brick.alive = false;

        // koliko je loptica ušla u ciglu po x i po y
        const overlapX = Math.min(ball.x + BALL_SIZE, brick.x + BRICK_WIDTH) - Math.max(ball.x, brick.x);
        const overlapY = Math.min(ball.y + BALL_SIZE, brick.y + BRICK_HEIGHT) - Math.max(ball.y, brick.y);

        if (Math.abs(overlapX - overlapY) < CORNER_TOLERANCE) {
            // skoro isto: kut, loptica se vraća nazad i ubrzava
            ball.vx = -ball.vx;
            ball.vy = -ball.vy;
            speedUpBall(ball);
            soundCorner();
        } else if (overlapX < overlapY) {
            // udar sa strane
            ball.vx = -ball.vx;
            soundBrick(brick.row);
        } else {
            // udar odozgo ili odozdo
            ball.vy = -ball.vy;
            soundBrick(brick.row);
        }

        // samo jedna cigla po frameu
        return true;
    }
    return false;
}

// crta lopticu
function drawBall(ball) {
    // kvadrat s 3D rubom
    drawBeveledRect(ball.x, ball.y, BALL_SIZE, BALL_SIZE, BALL_COLOR);
}
