// najdulji dopušteni korak vremena između dva framea (u sekundama),
// da objekti ne preskoče daleko kad se tab vrati iz pozadine
const MAX_FRAME_TIME = 0.03;

// debljina osvijetljenog/zasjenjenog ruba za 3D efekt (px)
const BEVEL_SIZE = 3;

// cigle: 5 redova po 10, ukupno 50
const BRICK_ROWS = 5;
const BRICK_COLS = 10;
const BRICK_COUNT = BRICK_ROWS * BRICK_COLS;

// veličina cigle i razmaci između cigli (px)
const BRICK_WIDTH = 60;
const BRICK_HEIGHT = 20;
const BRICK_GAP_X = 30;
const BRICK_GAP_Y = 15;

// y gornjeg reda cigli (ispod teksta s bodovima)
const BRICKS_TOP = 70;

// palica: veličina, udaljenost od dna, brzina (px/s) i boja
const PADDLE_WIDTH = 100;
const PADDLE_HEIGHT = 14;
const PADDLE_BOTTOM_OFFSET = 30;
const PADDLE_SPEED = 500;
const PADDLE_COLOR = "rgb(200, 200, 200)";

// loptica: stranica kvadrata, početna i najveća brzina (px/s), boja
const BALL_SIZE = 12;
const INITIAL_BALL_SPEED = 300;
const MAX_BALL_SPEED = 600;
const BALL_COLOR = "rgb(230, 230, 230)";

// udar u kut cigle: kad se preklapanja po x i y razlikuju za manje od ovoga (px)
const CORNER_TOLERANCE = 2;
// faktor ubrzanja loptice pri udaru u kut (+10 %)
const CORNER_SPEEDUP = 1.1;

// boja svakog reda, odozgo prema dolje
const BRICK_COLORS = [
    "rgb(153, 51, 0)",    // smeđa
    "rgb(255, 0, 0)",     // crvena
    "rgb(255, 153, 204)", // ružičasta
    "rgb(0, 255, 0)",     // zelena
    "rgb(255, 255, 153)"  // žuta
];
