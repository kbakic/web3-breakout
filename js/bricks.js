// stvara sve cigle, red po red
function createBricks() {
    const bricks = [];

    // širina cijelog reda, da ga centriramo
    const rowWidth = BRICK_COLS * BRICK_WIDTH + (BRICK_COLS - 1) * BRICK_GAP_X;
    const left = (canvas.width - rowWidth) / 2;

    for (let row = 0; row < BRICK_ROWS; row++) {
        for (let col = 0; col < BRICK_COLS; col++) {
            // dodaj novu ciglu u niz
            bricks.push({
                x: left + col * (BRICK_WIDTH + BRICK_GAP_X),
                y: BRICKS_TOP + row * (BRICK_HEIGHT + BRICK_GAP_Y),
                row: row, // treba za zvuk
                color: BRICK_COLORS[row],
                alive: true // false kad se razbije
            });
        }
    }

    return bricks;
}

// crta cigle koje još nisu razbijene
function drawBricks(bricks) {
    for (const brick of bricks) {
        if (brick.alive) {
            // cigla s 3D rubom
            drawBeveledRect(brick.x, brick.y, BRICK_WIDTH, BRICK_HEIGHT, brick.color);
        }
    }
}
