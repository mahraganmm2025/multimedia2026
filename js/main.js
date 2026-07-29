function setup() {
  createCanvas(windowWidth, windowHeight);

  createTitleParticles();
  createMenuButtons();
}


function draw() {
  // Background visible outside the 16:9 game area
  background(5, 12, 20);

  const scaleFactor = getGameScale();
  const offset = getGameOffset();

  push();

  translate(offset.x, offset.y);
  scale(scaleFactor);

  drawCurrentScreen();

  pop();
}


/**
 * Draws the screen represented by gameState.
 */
function drawCurrentScreen() {
  switch (gameState) {
    case GAME_STATES.MENU:
      drawMenuScreen();
      break;

    case GAME_STATES.LEVEL_SELECT:
      drawLevelSelectScreen();
      break;

    case GAME_STATES.GAME:
      drawMazeScreen();
      break;

    case GAME_STATES.GALLERY:
      drawGalleryScreen();
      break;

    case GAME_STATES.HOW_TO_PLAY:
      drawHowToPlayScreen();
      break;
  }
}


/**
 * Keeps the canvas fitted to the browser window.
 */
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}