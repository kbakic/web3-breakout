// vraća niz svih cigli, red po red
function createBricks() {
    const bricks = [];

    // ukupna širina jednog reda, da ga možemo centrirati
    const rowWidth = BRICK_COLS * BRICK_WIDTH + (BRICK_COLS - 1) * BRICK_GAP_X;
    const left = (canvas.width - rowWidth) / 2;

    for (let row = 0; row < BRICK_ROWS; row++) {
        for (let col = 0; col < BRICK_COLS; col++) {
            bricks.push({
                x: left + col * (BRICK_WIDTH + BRICK_GAP_X),
                y: BRICKS_TOP + row * (BRICK_HEIGHT + BRICK_GAP_Y),
                color: BRICK_COLORS[row],
                alive: true // false kad je loptica razbije
            });
        }
    }

    return bricks;
}

// crta sve cigle koje još nisu razbijene
function drawBricks(bricks) {
    for (const brick of bricks) {
        if (brick.alive) {
            drawBeveledRect(brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT, brick.color);
        }
    }
}
