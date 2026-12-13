// najveći dt u sekundama, da loptica ne preskoči puno kad se vratiš na tab
const MAX_FRAME_TIME = 0.03;

// debljina svijetlog i tamnog ruba za 3D efekt (px)
const BEVEL_SIZE = 3;

// cigle: 5 redova po 10
const BRICK_ROWS = 5;
const BRICK_COLS = 10;
const BRICK_COUNT = BRICK_ROWS * BRICK_COLS;

// veličina cigle i razmaci (px)
const BRICK_WIDTH = 60;
const BRICK_HEIGHT = 20;
const BRICK_GAP_X = 30;
const BRICK_GAP_Y = 15;

// y prvog reda cigli
const BRICKS_TOP = 70;

// palica: veličina, razmak od dna, brzina (px/s) i boja
const PADDLE_WIDTH = 100;
const PADDLE_HEIGHT = 14;
const PADDLE_BOTTOM_OFFSET = 30;
const PADDLE_SPEED = 500;
const PADDLE_COLOR = "rgb(200, 200, 200)";

// loptica: veličina, početna i najveća brzina (px/s) i boja
const BALL_SIZE = 12;
const INITIAL_BALL_SPEED = 300;
const MAX_BALL_SPEED = 600;
const BALL_COLOR = "rgb(230, 230, 230)";

// ako se preklapanja po x i y razlikuju manje od ovoga, to je udar u kut (px)
const CORNER_TOLERANCE = 2;
// ubrzanje kod udara u kut (+10 %)
const CORNER_SPEEDUP = 1.1;

// font za bodove
const HUD_FONT = "18px Verdana";
// ključ za rekord u localStorage
const HIGH_SCORE_KEY = "breakoutHighScore";

// font i boja za GAME OVER / YOU WIN!
const END_FONT = "bold 40px Verdana";
const END_COLOR = "yellow";

// glasnoća zvuka (0 do 1)
const SOUND_VOLUME = 0.1;
// ton cigle za svaki red (Hz)
const BRICK_ROW_NOTES = [880, 784, 659, 587, 523];

// boje redova cigli, odozgo prema dolje
const BRICK_COLORS = [
    "rgb(153, 51, 0)",
    "rgb(255, 0, 0)",
    "rgb(255, 153, 204)",
    "rgb(0, 255, 0)",
    "rgb(255, 255, 153)"
];
