// ==================================================
// THE ARMOR OF GOD
// Complete p5.js game-design file
//
// Current features:
// - Animated title screen
// - Start Game button
// - Level-selection screen
// - Six differently designed mazes
// - Armor Gallery
// - Bible Verses page
// - Responsive browser scaling
//
// Controls:
// - Click buttons to navigate
// - Press ESC to go back
//
// Player movement and wall collisions can be added later.
// ==================================================


// ==================================================
// GLOBAL VARIABLES
// ==================================================

// Controls which screen is currently visible.
//
// Possible values:
// "menu"
// "levelSelect"
// "game"
// "gallery"
// "verses"
let gameState = "menu";

// The maze currently being viewed
let currentLevel = 0;

// Title-screen particles
let particles = [];

// Title-screen buttons
let menuButtons = [];

// Internal game resolution
const GAME_WIDTH = 1280;
const GAME_HEIGHT = 720;

// Size of each maze square
const TILE_SIZE = 40;


// ==================================================
// LEVEL DATA
// ==================================================
//
// Tile meanings:
//
// 0 = open path
// 1 = maze wall
// 2 = starting location
// 3 = exit
//
// Every maze uses the same tile system,
// but each level draws its walls differently.
// ==================================================

const levels = [
  {
    name: "Level 1: Belt of Truth",
    theme: "garden",
    description: "Find your way through the Garden of Truth.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,0,1,0,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1],
  [1,0,1,3,1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0,1,0,1],
  [1,0,1,1,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,0,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1,0,1],
  [1,0,1,0,1,0,0,0,1,0,1,0,1,0,0,0,1,0,0,0,1,0,1,0,1],
  [1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,1],
  [1,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  },

  {
    name: "Level 2: Breastplate of Righteousness",
    theme: "stone",
    description: "Cross the ancient stone fortress.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,3,1],
  [1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,1],
  [1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,0,1],
  [1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0,1,0,0,0,1],
  [1,0,1,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1,0,1],
  [1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  },

  {
    name: "Level 3: Shoes of Peace",
    theme: "fence",
    description: "Follow the peaceful countryside path.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,1],
  [1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1,1,1,1,1,0,1],
  [1,0,0,0,1,0,1,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,1],
  [1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,1],
  [1,0,1,0,1,0,1,0,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1],
  [1,0,0,0,1,0,0,0,0,0,0,0,1,3,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  },

  {
    name: "Level 4: Shield of Faith",
    theme: "castle",
    description: "Navigate the walls of the royal castle.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,1,1,0,1],
  [1,0,0,0,1,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,1],
  [1,1,1,1,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,1,0,1],
  [1,0,1,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,1],
  [1,0,1,0,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1,0,1],
  [1,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,1,1,0,1,1,1,1,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1,0,0,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,0,1],
  [1,0,0,0,0,0,0,3,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  },

  {
    name: "Level 5: Helmet of Salvation",
    theme: "ice",
    description: "Find clarity inside the frozen maze.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,1,1,0,1,1,1,0,1,1,1],
  [1,0,0,0,1,0,0,0,0,0,1,0,1,0,0,0,1,0,0,0,1,0,0,0,1],
  [1,0,1,1,1,1,1,1,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,1,0,0,0,0,0,1,3,1,0,1,0,1,0,0,0,0,0,1,0,1],
  [1,1,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1],
  [1,0,0,0,1,0,1,0,0,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,0,1],
  [1,0,0,0,1,0,1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,1],
  [1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,1,1,0,1,1,1,0,1,0,1],
  [1,0,1,0,1,0,0,0,1,0,1,0,0,0,0,0,1,0,0,0,1,0,1,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,1,1,1,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  },

  {
    name: "Level 6: Sword of the Spirit",
    theme: "fire",
    description: "Complete the final maze through the battlefield.",

    maze: [
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
  [1,2,0,0,1,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1],
  [1,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,1,1,1,1,0,1],
  [1,0,1,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,0,0,0,0,1,0,1],
  [1,0,1,1,1,1,1,0,1,1,1,0,1,0,1,0,1,1,1,1,1,0,1,1,1],
  [1,0,0,0,0,0,1,0,1,0,0,0,1,0,1,0,0,0,0,3,1,0,0,0,1],
  [1,0,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1,1,1,1,1,1,1,0,1],
  [1,0,0,0,1,0,0,0,1,0,1,0,1,0,1,0,1,0,0,0,1,0,0,0,1],
  [1,1,1,0,1,1,1,1,1,0,1,0,1,0,1,1,1,0,1,0,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,1,0,1],
  [1,0,1,1,1,1,1,1,1,1,1,0,1,1,1,1,1,1,1,0,1,0,1,0,1],
  [1,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,1,0,1],
  [1,0,1,0,1,1,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1,0,1,0,1],
  [1,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1],
  [1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]
]
  }
];


// ==================================================
// SETUP
// ==================================================

function setup() {
  // Create a full-browser canvas
  createCanvas(windowWidth, windowHeight);

  // Create title-screen particles
  for (let i = 0; i < 80; i++) {
    particles.push(new Particle());
  }

  // Create title-screen buttons
  menuButtons = [
    new MenuButton(
      "START GAME",
      140,
      430,
      280,
      58,
      startGame
    ),

    new MenuButton(
      "ARMOR GALLERY",
      140,
      505,
      280,
      58,
      openGallery
    ),

    new MenuButton(
      "BIBLE VERSES",
      140,
      580,
      280,
      58,
      openVerses
    )
  ];
}


// ==================================================
// MAIN DRAW LOOP
// ==================================================

function draw() {
  // Background around the game if the browser is not 16:9
  background(5, 12, 20);

  // Calculate responsive scaling
  const scaleFactor = min(
    width / GAME_WIDTH,
    height / GAME_HEIGHT
  );

  // Center the game inside the browser
  const offsetX =
    (width - GAME_WIDTH * scaleFactor) / 2;

  const offsetY =
    (height - GAME_HEIGHT * scaleFactor) / 2;

  push();

  translate(offsetX, offsetY);
  scale(scaleFactor);

  // Draw the current screen
  if (gameState === "menu") {
    drawMenu();
  } else if (gameState === "levelSelect") {
    drawLevelSelect();
  } else if (gameState === "game") {
    drawLevel();
  } else if (gameState === "gallery") {
    drawGallery();
  } else if (gameState === "verses") {
    drawVerses();
  }

  pop();
}


// ==================================================
// TITLE SCREEN
// ==================================================

function drawMenu() {
  drawTitleBackground();

  // Update and display particles
  for (let particle of particles) {
    particle.update();
    particle.display();
  }

  // Decorative title elements
  drawCastle();
  drawLightRays();
  drawSword();
  drawShield();
  drawTitle();

  // Subtitle
  textAlign(CENTER);
  textStyle(NORMAL);
  textSize(18);
  fill(235, 220, 180);

  text(
    "PUT ON THE FULL ARMOR. STAND FIRM.",
    690,
    490
  );

  // Bible reference
  textSize(16);
  fill(205, 165, 75);

  text(
    "EPHESIANS 6:10-18",
    690,
    525
  );

  // Draw the title-screen buttons
  for (let button of menuButtons) {
    button.display();
  }
}


function drawTitleBackground() {
  // Dark vertical gradient
  for (let y = 0; y < GAME_HEIGHT; y += 4) {
    const amount = map(
      y,
      0,
      GAME_HEIGHT,
      0,
      1
    );

    const r = lerp(20, 4, amount);
    const g = lerp(40, 10, amount);
    const b = lerp(60, 18, amount);

    stroke(r, g, b);
    strokeWeight(4);

    line(0, y, GAME_WIDTH, y);
  }

  // Mountain silhouette
  noStroke();
  fill(20, 25, 30);

  beginShape();
  vertex(0, 560);
  vertex(150, 470);
  vertex(300, 530);
  vertex(480, 450);
  vertex(640, 530);
  vertex(820, 430);
  vertex(1000, 500);
  vertex(1280, 420);
  vertex(1280, 720);
  vertex(0, 720);
  endShape(CLOSE);
}


function drawLightRays() {
  push();

  blendMode(ADD);
  noStroke();

  // Transparent golden light rays
  for (let i = 0; i < 10; i++) {
    fill(255, 220, 130, 7);

    triangle(
      690,
      0,
      530 + i * 35,
      450,
      580 + i * 38,
      450
    );
  }

  // Main glow
  fill(255, 225, 150, 40);
  circle(690, 85, 180);

  blendMode(BLEND);

  pop();
}


function drawCastle() {
  push();

  translate(70, 265);

  noStroke();
  fill(5, 10, 16, 220);

  // Castle body and towers
  rect(0, 80, 180, 150);
  rect(25, 25, 50, 205);
  rect(110, 0, 55, 230);

  // Tower roofs
  triangle(20, 25, 50, -15, 80, 25);
  triangle(105, 0, 137, -45, 170, 0);

  // Windows
  fill(230, 160, 55, 150);

  for (let x = 20; x < 160; x += 40) {
    rect(x, 110, 8, 18);
  }

  pop();
}


function drawTitle() {
  textAlign(CENTER);

  push();

  // Golden title glow
  drawingContext.shadowBlur = 24;
  drawingContext.shadowColor =
    "rgba(255, 190, 70, 0.8)";

  fill(230, 182, 75);
  stroke(80, 45, 10);
  strokeWeight(4);

  textStyle(BOLD);

  textSize(34);
  text("THE", 675, 180);

  textSize(86);
  text("ARMOR", 675, 270);

  textSize(34);
  text("OF", 675, 318);

  textSize(92);
  text("GOD", 675, 410);

  pop();
}


function drawSword() {
  push();

  translate(1090, 105);
  rotate(0.12);

  drawingContext.shadowBlur = 18;
  drawingContext.shadowColor =
    "rgba(255, 205, 90, 0.5)";

  // Sword blade
  stroke(80);
  strokeWeight(4);
  fill(175, 185, 195);

  beginShape();
  vertex(-14, 80);
  vertex(14, 80);
  vertex(9, 455);
  vertex(0, 500);
  vertex(-9, 455);
  endShape(CLOSE);

  // Sword guard
  fill(205, 160, 60);
  stroke(90, 55, 15);
  strokeWeight(5);

  rectMode(CENTER);
  rect(0, 80, 115, 18, 5);

  // Sword handle
  fill(70, 40, 25);
  rect(0, 35, 26, 85, 10);

  // Pommel
  fill(210, 170, 70);
  circle(0, -12, 35);

  rectMode(CORNER);

  pop();
}


function drawShield() {
  push();

  translate(930, 325);

  drawingContext.shadowBlur = 25;
  drawingContext.shadowColor =
    "rgba(0, 0, 0, 0.8)";

  // Shield body
  stroke(190, 145, 55);
  strokeWeight(12);
  fill(20, 25, 30);

  beginShape();
  vertex(-120, -125);
  vertex(120, -125);
  vertex(135, 20);
  vertex(90, 155);
  vertex(0, 215);
  vertex(-90, 155);
  vertex(-135, 20);
  endShape(CLOSE);

  // Cross
  stroke(230, 180, 70);
  strokeWeight(14);

  line(0, -65, 0, 125);
  line(-65, -5, 65, -5);

  // Cross glow
  noStroke();
  fill(255, 225, 130, 80);
  circle(0, -5, 35);

  pop();
}


// ==================================================
// LEVEL-SELECTION SCREEN
// ==================================================

function drawLevelSelect() {
  background(10, 18, 28);

  // Decorative background circles
  noStroke();

  for (let i = 0; i < 8; i++) {
    fill(210, 165, 60, 15);

    circle(
      120 + i * 170,
      150 + (i % 2) * 420,
      170
    );
  }

  // Screen title
  fill(230, 185, 80);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(48);

  text(
    "Choose Your Armor",
    GAME_WIDTH / 2,
    85
  );

  // Screen subtitle
  fill(220);
  textStyle(NORMAL);
  textSize(18);

  text(
    "Select one of the six Armor of God maze levels.",
    GAME_WIDTH / 2,
    120
  );

  // Draw all six level buttons
  for (let i = 0; i < levels.length; i++) {
    const column = i % 2;
    const row = floor(i / 2);

    const x = 210 + column * 450;
    const y = 175 + row * 125;

    drawLevelButton(
      levels[i].name,
      levels[i].description,
      x,
      y,
      410,
      90
    );
  }

  // Back instructions
  fill(180);
  textSize(16);

  text(
    "Press ESC to return to the title screen",
    GAME_WIDTH / 2,
    675
  );
}


function drawLevelButton(description, subtitle, x, y, w, h) {
  const mouse = getGameMousePosition();

  const hovered =
    mouse.x >= x &&
    mouse.x <= x + w &&
    mouse.y >= y &&
    mouse.y <= y + h;

  push();

  // Hover appearance
  if (hovered) {
    fill(145, 95, 20);
    stroke(255, 205, 90);

    drawingContext.shadowBlur = 20;
    drawingContext.shadowColor =
      "rgba(255, 190, 60, 0.8)";
  }

  // Normal appearance
  else {
    fill(18, 28, 40);
    stroke(150, 115, 50);
  }

  strokeWeight(3);
  rect(x, y, w, h, 10);

  // Level name
  noStroke();
  fill(hovered ? 255 : 235);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(20);

  text(
    description,
    x + w / 2,
    y + 30
  );

  // Level description
  fill(hovered ? 245 : 190);
  textStyle(NORMAL);
  textSize(13);

  text(
    subtitle,
    x + w / 2,
    y + 61
  );

  pop();
}


// ==================================================
// MAZE LEVEL SCREEN
// ==================================================

function drawLevel() {
  const level = levels[currentLevel];

  // Draw this level's background
  drawThemeBackground(level.theme);

  // Draw the header
  drawLevelHeader(level);

  // Draw the maze itself
  drawMaze(level);
}


function drawThemeBackground(theme) {
  if (theme === "garden") {
    background(90, 145, 75);

    // Grass lines
    stroke(70, 125, 60);

    for (let i = 0; i < 300; i++) {
      const x = randomSeededX(i);
      const y = randomSeededY(i);

      line(x, y, x + 3, y - 8);
    }
  }

  else if (theme === "stone") {
    background(95, 88, 78);

    // Stone floor grid
    stroke(75, 68, 60);
    strokeWeight(2);

    for (let y = 0; y < GAME_HEIGHT; y += 50) {
      line(0, y, GAME_WIDTH, y);
    }

    for (let x = 0; x < GAME_WIDTH; x += 100) {
      line(x, 0, x, GAME_HEIGHT);
    }
  }

  else if (theme === "fence") {
    background(155, 190, 105);

    // Grass marks
    stroke(125, 165, 85);

    for (let x = 0; x < GAME_WIDTH; x += 24) {
      line(
        x,
        GAME_HEIGHT,
        x + 10,
        GAME_HEIGHT - 18
      );
    }
  }

  else if (theme === "castle") {
    background(55, 60, 70);

    // Dark castle floor lines
    stroke(40, 45, 52);

    for (let y = 0; y < GAME_HEIGHT; y += 60) {
      line(0, y, GAME_WIDTH, y);
    }
  }

  else if (theme === "ice") {
    background(155, 205, 225);

    // Ice cracks
    stroke(205, 240, 250, 130);

    for (let i = 0; i < 25; i++) {
      const x = i * 55;

      line(x, 100, x + 25, 150);
      line(x + 25, 150, x + 5, 190);
    }
  }

  else if (theme === "fire") {
    background(50, 18, 15);

    // Lava glow lines
    stroke(160, 55, 25, 120);

    for (let y = 120; y < GAME_HEIGHT; y += 65) {
      line(0, y, GAME_WIDTH, y);
    }
  }
}


function drawLevelHeader(level) {
  // Dark header panel
  noStroke();
  fill(0, 0, 0, 175);

  rect(
    0,
    0,
    GAME_WIDTH,
    95
  );

  // Level name
  fill(245, 205, 100);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(32);

  text(
    level.name,
    GAME_WIDTH / 2,
    37
  );

  // Level description
  fill(235);
  textStyle(NORMAL);
  textSize(16);

  text(
    level.description,
    GAME_WIDTH / 2,
    66
  );

  // Back instructions
  fill(200);
  textSize(13);

  text(
    "Press ESC to return to level selection",
    GAME_WIDTH / 2,
    87
  );
}


function drawMaze(level) {
  const maze = level.maze;

  // Find the maze's total pixel size
  const mazeWidth =
    maze[0].length * TILE_SIZE;

  const mazeHeight =
    maze.length * TILE_SIZE;

  // Center the maze underneath the header
  const mazeX =
    (GAME_WIDTH - mazeWidth) / 2;

  const mazeY = 98;

  // Draw every tile
  for (let row = 0; row < maze.length; row++) {
    for (
      let column = 0;
      column < maze[row].length;
      column++
    ) {
      const tile = maze[row][column];

      const x =
        mazeX + column * TILE_SIZE;

      const y =
        mazeY + row * TILE_SIZE;

      // Draw the ground underneath every tile
      drawPathTile(level.theme, x, y);

      // Draw a wall
      if (tile === 1) {
        drawWallTile(level.theme, x, y);
      }

      // Draw the start marker
      else if (tile === 2) {
        drawStartTile(x, y);
      }

      // Draw the exit
      else if (tile === 3) {
        drawExitTile(x, y);
      }
    }
  }
}


// ==================================================
// PATH TILE DESIGN
// ==================================================

function drawPathTile(theme, x, y) {
  noStroke();

  if (theme === "garden") {
    fill(185, 150, 95);
  } else if (theme === "stone") {
    fill(130, 120, 105);
  } else if (theme === "fence") {
    fill(195, 175, 115);
  } else if (theme === "castle") {
    fill(100, 105, 110);
  } else if (theme === "ice") {
    fill(205, 235, 245);
  } else if (theme === "fire") {
    fill(80, 45, 35);
  }

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );
}


// ==================================================
// WALL-TILE SELECTION
// ==================================================

function drawWallTile(theme, x, y) {
  if (theme === "garden") {
    drawBush(x, y);
  } else if (theme === "stone") {
    drawStoneWall(x, y);
  } else if (theme === "fence") {
    drawFence(x, y);
  } else if (theme === "castle") {
    drawCastleWall(x, y);
  } else if (theme === "ice") {
    drawIceWall(x, y);
  } else if (theme === "fire") {
    drawLavaRock(x, y);
  }
}


// ==================================================
// LEVEL 1: BUSH WALL
// ==================================================

function drawBush(x, y) {
  noStroke();

  // Dark base
  fill(35, 100, 45);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  // Bush leaves
  fill(55, 135, 60);

  circle(x + 12, y + 25, 30);
  circle(x + 25, y + 16, 34);
  circle(x + 38, y + 27, 29);

  // Leaf highlights
  fill(85, 165, 75);

  circle(x + 20, y + 13, 10);
  circle(x + 36, y + 18, 8);
}


// ==================================================
// LEVEL 2: STONE WALL
// ==================================================

function drawStoneWall(x, y) {
  stroke(70);
  strokeWeight(2);
  fill(105, 100, 92);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  // Stone divisions
  line(
    x,
    y + TILE_SIZE / 2,
    x + TILE_SIZE,
    y + TILE_SIZE / 2
  );

  line(
    x + TILE_SIZE / 2,
    y,
    x + TILE_SIZE / 2,
    y + TILE_SIZE / 2
  );

  line(
    x + TILE_SIZE / 4,
    y + TILE_SIZE / 2,
    x + TILE_SIZE / 4,
    y + TILE_SIZE
  );
}


// ==================================================
// LEVEL 3: WOODEN FENCE
// ==================================================

function drawFence(x, y) {
  noStroke();

  // Grass underneath the fence
  fill(100, 155, 70);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  stroke(95, 60, 30);
  strokeWeight(6);

  // Vertical posts
  line(
    x + 10,
    y + 5,
    x + 10,
    y + TILE_SIZE
  );

  line(
    x + 38,
    y + 5,
    x + 38,
    y + TILE_SIZE
  );

  // Horizontal boards
  line(
    x + 2,
    y + 17,
    x + 46,
    y + 17
  );

  line(
    x + 2,
    y + 35,
    x + 46,
    y + 35
  );
}


// ==================================================
// LEVEL 4: CASTLE WALL
// ==================================================

function drawCastleWall(x, y) {
  stroke(50);
  strokeWeight(2);
  fill(75, 80, 88);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  // Castle brick lines
  line(x, y + 16, x + TILE_SIZE, y + 16);
  line(x, y + 32, x + TILE_SIZE, y + 32);

  line(x + 20, y, x + 20, y + 16);
  line(x + 32, y + 16, x + 32, y + 32);
  line(x + 15, y + 32, x + 15, y + TILE_SIZE);

  // Stone highlight
  stroke(115, 120, 128);

  line(
    x + 3,
    y + 3,
    x + TILE_SIZE - 3,
    y + 3
  );
}


// ==================================================
// LEVEL 5: ICE WALL
// ==================================================

function drawIceWall(x, y) {
  stroke(225, 250, 255);
  strokeWeight(2);
  fill(90, 180, 220, 220);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE,
    5
  );

  // Ice shine
  line(x + 8, y + 8, x + 25, y + 8);
  line(x + 8, y + 8, x + 8, y + 25);

  // Ice crack
  stroke(50, 140, 190);

  line(x + 30, y + 12, x + 25, y + 25);
  line(x + 25, y + 25, x + 34, y + 38);
}


// ==================================================
// LEVEL 6: LAVA ROCK
// ==================================================

function drawLavaRock(x, y) {
  stroke(30, 15, 12);
  strokeWeight(2);
  fill(50, 40, 38);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  // Glowing cracks
  stroke(240, 85, 20);
  strokeWeight(3);

  line(x + 8, y + 5, x + 20, y + 20);
  line(x + 20, y + 20, x + 13, y + 36);
  line(x + 20, y + 20, x + 38, y + 27);
}


// ==================================================
// START TILE
// ==================================================

function drawStartTile(x, y) {
  noStroke();
  fill(65, 170, 100);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  fill(255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(13);

  text(
    "START",
    x + TILE_SIZE / 2,
    y + TILE_SIZE / 2
  );
}


// ==================================================
// EXIT TILE
// ==================================================

function drawExitTile(x, y) {
  // Golden exit background
  noStroke();
  fill(210, 165, 45);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  // Door
  fill(100, 55, 25);

  rect(
    x + 11,
    y + 8,
    TILE_SIZE - 22,
    TILE_SIZE - 8,
    8,
    8,
    0,
    0
  );

  // Door handle
  fill(245, 205, 80);

  circle(
    x + 32,
    y + 29,
    5
  );
}


// ==================================================
// ARMOR GALLERY
// ==================================================

function drawGallery() {
  background(18, 22, 30);

  fill(230, 185, 80);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(52);

  text(
    "Armor Gallery",
    GAME_WIDTH / 2,
    95
  );

  const armorPieces = [
    "Belt of Truth",
    "Breastplate of Righteousness",
    "Shoes of Peace",
    "Shield of Faith",
    "Helmet of Salvation",
    "Sword of the Spirit"
  ];

  textStyle(NORMAL);
  textSize(25);

  // Display all six armor pieces
  for (let i = 0; i < armorPieces.length; i++) {
    fill(230);

    text(
      armorPieces[i],
      GAME_WIDTH / 2,
      180 + i * 65
    );
  }

  fill(180);
  textSize(17);

  text(
    "Press ESC to return to the title screen",
    GAME_WIDTH / 2,
    655
  );
}


// ==================================================
// BIBLE VERSES SCREEN
// ==================================================

function drawVerses() {
  background(15, 20, 28);

  fill(230, 185, 80);
  textAlign(CENTER);
  textStyle(BOLD);
  textSize(46);

  text(
    "Ephesians 6:10-18",
    GAME_WIDTH / 2,
    100
  );

  fill(235);
  textStyle(NORMAL);
  textSize(23);

  text(
    "Put on the full armor of God,\nso that you can take your stand.",
    GAME_WIDTH / 2,
    250
  );

  fill(180);
  textSize(17);

  text(
    "Press ESC to return to the title screen",
    GAME_WIDTH / 2,
    655
  );
}


// ==================================================
// BUTTON ACTIONS
// ==================================================

function startGame() {
  gameState = "levelSelect";
}


function openGallery() {
  gameState = "gallery";
}


function openVerses() {
  gameState = "verses";
}


// ==================================================
// MOUSE CONTROLS
// ==================================================

function mousePressed() {
  // Convert the real mouse position into
  // the internal 1280 by 720 coordinates.
  const position = getGameMousePosition();

  // Check title-screen buttons
  if (gameState === "menu") {
    for (let button of menuButtons) {
      button.checkClick(
        position.x,
        position.y
      );
    }
  }

  // Check level-selection buttons
  else if (gameState === "levelSelect") {
    for (let i = 0; i < levels.length; i++) {
      const column = i % 2;
      const row = floor(i / 2);

      const x = 210 + column * 450;
      const y = 175 + row * 125;
      const w = 410;
      const h = 90;

      const clicked =
        position.x >= x &&
        position.x <= x + w &&
        position.y >= y &&
        position.y <= y + h;

      if (clicked) {
        currentLevel = i;
        gameState = "game";
      }
    }
  }
}


// ==================================================
// KEYBOARD CONTROLS
// ==================================================

function keyPressed() {
  // ESC moves one screen backward
  if (keyCode === ESCAPE) {
    if (gameState === "game") {
      gameState = "levelSelect";
    }

    else if (
      gameState === "levelSelect" ||
      gameState === "gallery" ||
      gameState === "verses"
    ) {
      gameState = "menu";
    }
  }
}


// ==================================================
// RESPONSIVE CANVAS
// ==================================================

function windowResized() {
  // Resize the p5 canvas whenever
  // the browser window changes size.
  resizeCanvas(windowWidth, windowHeight);
}


function getGameMousePosition() {
  // Use the same scaling calculation as draw()
  const scaleFactor = min(
    width / GAME_WIDTH,
    height / GAME_HEIGHT
  );

  const offsetX =
    (width - GAME_WIDTH * scaleFactor) / 2;

  const offsetY =
    (height - GAME_HEIGHT * scaleFactor) / 2;

  // Convert browser coordinates into game coordinates
  return {
    x: (mouseX - offsetX) / scaleFactor,
    y: (mouseY - offsetY) / scaleFactor
  };
}


// ==================================================
// MENU BUTTON CLASS
// ==================================================

class MenuButton {
  constructor(label, x, y, w, h, action) {
    this.label = label;
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;

    // Function that runs when clicked
    this.action = action;
  }


  isHovered() {
    const position = getGameMousePosition();

    return (
      position.x >= this.x &&
      position.x <= this.x + this.w &&
      position.y >= this.y &&
      position.y <= this.y + this.h
    );
  }


  display() {
    const hovered = this.isHovered();

    push();

    // Hover appearance
    if (hovered) {
      drawingContext.shadowBlur = 25;
      drawingContext.shadowColor =
        "rgba(255, 190, 60, 0.8)";

      fill(145, 95, 20);
      stroke(255, 205, 90);
    }

    // Normal appearance
    else {
      fill(12, 20, 28, 220);
      stroke(160, 120, 55);
    }

    strokeWeight(3);

    rect(
      this.x,
      this.y,
      this.w,
      this.h,
      7
    );

    noStroke();
    fill(hovered ? 255 : 225);
    textAlign(CENTER, CENTER);
    textStyle(BOLD);
    textSize(20);

    text(
      this.label,
      this.x + this.w / 2,
      this.y + this.h / 2
    );

    pop();
  }


  checkClick(mx, my) {
    const clicked =
      mx >= this.x &&
      mx <= this.x + this.w &&
      my >= this.y &&
      my <= this.y + this.h;

    if (clicked) {
      this.action();
    }
  }
}


// ==================================================
// TITLE-SCREEN PARTICLE CLASS
// ==================================================

class Particle {
  constructor() {
    this.reset();

    // Initially place particles around the screen
    this.y = random(GAME_HEIGHT);
  }


  reset() {
    // Start near the bottom
    this.x = random(GAME_WIDTH);
    this.y = GAME_HEIGHT + random(100);

    // Random particle properties
    this.size = random(2, 6);
    this.speed = random(0.3, 1.2);
    this.drift = random(-0.4, 0.4);
    this.alpha = random(80, 220);
  }


  update() {
    // Move upward
    this.y -= this.speed;

    // Drift sideways
    this.x += this.drift;

    // Restart after leaving the screen
    if (this.y < -20) {
      this.reset();
    }
  }


  display() {
    push();

    noStroke();

    fill(
      255,
      145,
      45,
      this.alpha
    );

    drawingContext.shadowBlur = 10;
    drawingContext.shadowColor =
      "rgba(255, 100, 20, 0.8)";

    circle(
      this.x,
      this.y,
      this.size
    );

    pop();
  }
}


// ==================================================
// REPEATABLE BACKGROUND POSITIONS
// ==================================================
//
// These functions create grass positions that
// remain stable instead of changing every frame.
// ==================================================

function randomSeededX(number) {
  return (number * 83) % GAME_WIDTH;
}


function randomSeededY(number) {
  return (number * 47) % GAME_HEIGHT;
}