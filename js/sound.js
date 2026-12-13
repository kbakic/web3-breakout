// audio kontekst, stvara se tek kad igrač pritisne SPACE
// (preglednik ne pušta zvuk prije nego korisnik nešto pritisne)
let audioCtx = null;

// pokreće zvuk, zove se na SPACE
function initSound() {
    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === "suspended") {
        audioCtx.resume();
    }
}

// svira jedan ton: frekvencija (Hz), trajanje (s), kašnjenje (s) i vrsta vala
function playTone(frequency, duration, delay = 0, type = "square") {
    if (!audioCtx) {
        return;
    }
    const start = audioCtx.currentTime + delay;

    // oscilator daje ton, gain glasnoću
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.value = frequency;

    // ton se stiša prema kraju da ne pucketa
    gain.gain.setValueAtTime(SOUND_VOLUME, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);

    // spoji oscilator na glasnoću, a nju na zvučnike
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    // pokreni i zaustavi ton
    osc.start(start);
    osc.stop(start + duration);
}

// svira tonove jedan za drugim
function playMelody(frequencies, noteLength) {
    for (let i = 0; i < frequencies.length; i++) {
        // svaki ton krene kad prethodni završi
        playTone(frequencies[i], noteLength, i * noteLength);
    }
}

// zvuk na početku igre
function soundStart() {
    playTone(660, 0.1);
}

// zvuk palice
function soundPaddle() {
    playTone(440, 0.08);
}

// zvuk zida, tiši i niži
function soundWall() {
    playTone(220, 0.05, 0, "triangle");
}

// zvuk cigle, ovisi o redu
function soundBrick(row) {
    playTone(BRICK_ROW_NOTES[row], 0.1);
}

// zvuk udara u kut, dva tona prema gore
function soundCorner() {
    playMelody([660, 990], 0.06);
}

// zvuk za GAME OVER, tonovi idu prema dolje
function soundGameOver() {
    playMelody([392, 330, 262, 196], 0.18);
}

// zvuk za pobjedu, tonovi idu prema gore
function soundWin() {
    playMelody([523, 659, 784, 1047], 0.15);
}
