// Ispisuje tekst na canvas.
// align: "left" | "center" | "right" - koja točka teksta je na x
// baseline: "top" | "middle" | ... - koja točka teksta je na y
function drawText(text, x, y, font, color, align, baseline) {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = baseline;
    ctx.fillText(text, x, y);
}

// crta pravokutnik s 3D efektom: gornji i lijevi rub su svjetliji
// (kao da svjetlo dolazi gore lijevo), donji i desni tamniji
function drawBeveledRect(x, y, w, h, color) {
    const b = BEVEL_SIZE;

    // osnovna boja
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);

    // svijetli rub: lik u obliku slova L uz gornji i lijevi rub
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

    // tamni rub: isti oblik uz donji i desni rub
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
