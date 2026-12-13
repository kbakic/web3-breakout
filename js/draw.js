// ispis teksta; align i baseline određuju koji dio teksta je na x, y
function drawText(text, x, y, font, color, align, baseline) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    // crta tekst
    ctx.fillText(text, x, y);
}

// pravokutnik s 3D rubom: gore i lijevo svjetlije, dolje i desno tamnije
function drawBeveledRect(x, y, w, h, color) {
    const b = BEVEL_SIZE;

    // osnovna boja
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);

    // svijetli rub gore i lijevo (oblik slova L)
    ctx.fillStyle = "rgba(255, 255, 255, 0.5)";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w - b, y + b);
    ctx.lineTo(x + b, y + b);
    ctx.lineTo(x + b, y + h - b);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fill();

    // tamni rub dolje i desno
    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.beginPath();
    ctx.moveTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.lineTo(x + b, y + h - b);
    ctx.lineTo(x + w - b, y + h - b);
    ctx.lineTo(x + w - b, y + b);
    ctx.lineTo(x + w, y);
    ctx.closePath();
    ctx.fill();
}
