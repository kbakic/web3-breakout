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
