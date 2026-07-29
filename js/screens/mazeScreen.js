function drawMazeScreen() {

  const level =
    levels[currentLevel];

  drawThemeBackground(
    level.theme
  );

  drawLevelHeader(
    level
  );

  drawMaze(
    level
  );
}


function drawLevelHeader(
  level
) {

  noStroke();

  fill(
    0,
    0,
    0,
    175
  );

  rect(
    0,
    0,
    GAME_WIDTH,
    75
  );

  fill(
    245,
    205,
    100
  );

  textAlign(
    CENTER
  );

  textStyle(
    BOLD
  );

  textSize(32);

  text(
    level.name,
    GAME_WIDTH / 2,
    38
  );

  fill(200);

  textSize(13);

  text(
    "Press ESC to return to level selection",
    GAME_WIDTH / 2,
    64
  );
}


function drawMaze(
  level
) {

  const maze =
    level.maze;

  const mazeWidth =
    maze[0].length *
    TILE_SIZE;

  const mazeX =
    (
      GAME_WIDTH -
      mazeWidth
    ) / 2;

  const mazeY =
    78;

  for (
    let row = 0;
    row < maze.length;
    row++
  ) {

    for (
      let col = 0;
      col <
      maze[row].length;
      col++
    ) {

      const tile =
        maze[row][col];

      const x =
        mazeX +
        col *
        TILE_SIZE;

      const y =
        mazeY +
        row *
        TILE_SIZE;

      drawPathTile(
        level.theme,
        x,
        y
      );

      if (
        tile === 1
      ) {
        drawWallTile(
          level.theme,
          x,
          y
        );
      }

      else if (
        tile === 2
      ) {
        drawStartTile(
          x,
          y
        );
      }

      else if (
        tile === 3
      ) {
        drawExitTile(
          x,
          y
        );
      }
    }
  }
}