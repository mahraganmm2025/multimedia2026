function mousePressed() {

  const mouse =
    getGameMousePosition();

  if (
    gameState ===
    GAME_STATES.MENU
  ) {
    for (
      let button of
      menuButtons
    ) {
      button.checkClick(
        mouse.x,
        mouse.y
      );
    }
  }

  else if (
    gameState ===
    GAME_STATES.LEVEL_SELECT
  ) {

    for (
      let i = 0;
      i < levels.length;
      i++
    ) {

      const column =
        i % 2;

      const row =
        floor(i / 2);

      const x =
        210 +
        column *
        450;

      const y =
        190 +
        row *
        115;

      const clicked =
        mouse.x >= x &&
        mouse.x <= x + 410 &&
        mouse.y >= y &&
        mouse.y <= y + 75;

      if (
        clicked
      ) {
        currentLevel =
          i;

        gameState =
          GAME_STATES.GAME;
      }
    }
  }
}


function keyPressed() {

  if (
    keyCode ===
    ESCAPE
  ) {

    if (
      gameState ===
      GAME_STATES.GAME
    ) {
      gameState =
        GAME_STATES.LEVEL_SELECT;
    }

    else if (
      gameState ===
      GAME_STATES.LEVEL_SELECT ||
      gameState ===
      GAME_STATES.GALLERY ||
      gameState ===
      GAME_STATES.HOW_TO_PLAY
    ) {
      gameState =
        GAME_STATES.MENU;
    }
  }
}