/**
 * Returns the scale used to fit the internal game resolution
 * inside the browser window.
 */
function getGameScale() {
  return min(
    width / GAME_WIDTH,
    height / GAME_HEIGHT
  );
}


/**
 * Returns the horizontal and vertical offsets needed
 * to center the game in the browser.
 */
function getGameOffset() {
  const scaleFactor = getGameScale();

  return {
    x: (width - GAME_WIDTH * scaleFactor) / 2,
    y: (height - GAME_HEIGHT * scaleFactor) / 2
  };
}


/**
 * Converts the browser's mouse position into the game's
 * internal 1280 × 720 coordinate system.
 */
function getGameMousePosition() {
  const scaleFactor = getGameScale();
  const offset = getGameOffset();

  return {
    x: (mouseX - offset.x) / scaleFactor,
    y: (mouseY - offset.y) / scaleFactor
  };
}


/**
 * Produces repeatable horizontal positions for decorative
 * background elements.
 */
function randomSeededX(number) {
  return (number * 83) % GAME_WIDTH;
}


/**
 * Produces repeatable vertical positions for decorative
 * background elements.
 */
function randomSeededY(number) {
  return (number * 47) % GAME_HEIGHT;
}