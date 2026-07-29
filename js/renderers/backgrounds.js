function drawThemeBackground(theme) {
  switch (theme) {
    case "forest":
      drawForestBackground();
      break;

    case "stone":
      drawStoneBackground();
      break;

    case "peace":
      drawPeaceBackground();
      break;

    case "castle":
      drawCastleBackground();
      break;

    case "ice":
      drawIceBackground();
      break;

    case "lava":
      drawLavaBackground();
      break;

    default:
      background(10, 18, 28);
  }
}


function drawForestBackground() {
  background(20, 48, 32);

  noStroke();

  fill(15, 35, 25);

  for (let x = 0; x < GAME_WIDTH; x += 90) {
    triangle(
      x,
      GAME_HEIGHT,
      x + 45,
      170,
      x + 90,
      GAME_HEIGHT
    );
  }

  fill(75, 110, 55, 60);

  for (let i = 0; i < 16; i++) {
    circle(
      randomSeededX(i + 10),
      randomSeededY(i + 30),
      120
    );
  }
}


function drawStoneBackground() {
  background(55, 58, 62);

  stroke(90, 92, 96);
  strokeWeight(2);

  const brickWidth = 120;
  const brickHeight = 60;

  for (let row = 0; row < 12; row++) {
    const offset =
      row % 2 === 0
        ? 0
        : brickWidth / 2;

    for (
      let x = -brickWidth;
      x < GAME_WIDTH + brickWidth;
      x += brickWidth
    ) {
      noFill();

      rect(
        x + offset,
        row * brickHeight,
        brickWidth,
        brickHeight
      );
    }
  }
}


function drawPeaceBackground() {
  background(90, 145, 185);

  noStroke();

  fill(255, 255, 255, 80);

  for (let i = 0; i < 14; i++) {
    ellipse(
      randomSeededX(i + 15),
      80 + (i % 5) * 115,
      180,
      55
    );
  }

  fill(75, 130, 70);

  rect(
    0,
    GAME_HEIGHT - 120,
    GAME_WIDTH,
    120
  );
}


function drawCastleBackground() {
  background(35, 42, 55);

  noStroke();

  fill(20, 25, 35);

  rect(
    0,
    GAME_HEIGHT - 190,
    GAME_WIDTH,
    190
  );

  for (let x = 0; x < GAME_WIDTH; x += 90) {
    rect(
      x,
      GAME_HEIGHT - 245,
      60,
      70
    );
  }

  fill(235, 205, 125, 35);

  circle(
    1040,
    115,
    170
  );
}


function drawIceBackground() {
  background(150, 205, 225);

  noStroke();

  fill(225, 250, 255, 90);

  for (let i = 0; i < 18; i++) {
    triangle(
      randomSeededX(i + 5),
      0,
      randomSeededX(i + 5) + 60,
      0,
      randomSeededX(i + 5) + 30,
      130 + (i % 4) * 40
    );
  }

  stroke(220, 250, 255, 80);
  strokeWeight(3);

  for (let i = 0; i < 20; i++) {
    const x = randomSeededX(i + 20);
    const y = randomSeededY(i + 40);

    line(
      x - 10,
      y,
      x + 10,
      y
    );

    line(
      x,
      y - 10,
      x,
      y + 10
    );
  }
}


function drawLavaBackground() {
  background(45, 15, 12);

  noStroke();

  fill(120, 30, 12);

  for (let i = 0; i < 12; i++) {
    ellipse(
      randomSeededX(i + 30),
      randomSeededY(i + 20),
      220,
      70
    );
  }

  fill(255, 90, 15, 75);

  for (let i = 0; i < 18; i++) {
    circle(
      randomSeededX(i + 80),
      randomSeededY(i + 55),
      30 + (i % 4) * 14
    );
  }
}