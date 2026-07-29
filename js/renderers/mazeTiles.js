function drawPathTile(
  theme,
  x,
  y
) {
  noStroke();

  switch (theme) {
    case "forest":
      fill(115, 95, 58);
      break;

    case "stone":
      fill(125, 125, 130);
      break;

    case "peace":
      fill(190, 210, 145);
      break;

    case "castle":
      fill(90, 85, 80);
      break;

    case "ice":
      fill(205, 235, 245);
      break;

    case "lava":
      fill(75, 42, 30);
      break;

    default:
      fill(75);
  }

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  stroke(0, 0, 0, 30);
  strokeWeight(1);
  noFill();

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );
}


function drawWallTile(
  theme,
  x,
  y
) {
  switch (theme) {
    case "forest":
      drawBush(x, y);
      break;

    case "stone":
      drawStoneWall(x, y);
      break;

    case "peace":
      drawFence(x, y);
      break;

    case "castle":
      drawCastleWall(x, y);
      break;

    case "ice":
      drawIceWall(x, y);
      break;

    case "lava":
      drawLavaRock(x, y);
      break;
  }
}


function drawBush(
  x,
  y
) {
  noStroke();

  fill(30, 80, 40);

  circle(
    x + 13,
    y + 23,
    28
  );

  circle(
    x + 27,
    y + 15,
    30
  );

  circle(
    x + 30,
    y + 30,
    28
  );

  fill(55, 120, 55);

  circle(
    x + 17,
    y + 13,
    15
  );
}


function drawStoneWall(
  x,
  y
) {
  stroke(65, 65, 70);
  strokeWeight(2);

  fill(90, 92, 98);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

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

  line(
    x + TILE_SIZE * 0.75,
    y + TILE_SIZE / 2,
    x + TILE_SIZE * 0.75,
    y + TILE_SIZE
  );
}


function drawFence(
  x,
  y
) {
  noStroke();

  fill(115, 75, 35);

  rect(
    x + 5,
    y + 3,
    8,
    TILE_SIZE - 6
  );

  rect(
    x + 27,
    y + 3,
    8,
    TILE_SIZE - 6
  );

  rect(
    x,
    y + 12,
    TILE_SIZE,
    7
  );

  rect(
    x,
    y + 27,
    TILE_SIZE,
    7
  );

  fill(145, 100, 45);

  triangle(
    x + 5,
    y + 3,
    x + 13,
    y + 3,
    x + 9,
    y - 5
  );

  triangle(
    x + 27,
    y + 3,
    x + 35,
    y + 3,
    x + 31,
    y - 5
  );
}


function drawCastleWall(
  x,
  y
) {
  stroke(45, 45, 50);
  strokeWeight(2);

  fill(75, 78, 85);

  rect(
    x,
    y,
    TILE_SIZE,
    TILE_SIZE
  );

  fill(95, 98, 105);

  rect(
    x + 3,
    y + 3,
    13,
    13
  );

  rect(
    x + 22,
    y + 3,
    15,
    13
  );

  rect(
    x + 3,
    y + 22,
    20,
    15
  );

  rect(
    x + 27,
    y + 22,
    10,
    15
  );
}


function drawIceWall(
  x,
  y
) {
  noStroke();

  fill(165, 220, 240);

  beginShape();

  vertex(x, y + TILE_SIZE);
  vertex(x + 5, y + 8);
  vertex(x + 16, y);
  vertex(x + 23, y + 10);
  vertex(x + 33, y + 3);
  vertex(x + TILE_SIZE, y + 15);
  vertex(x + TILE_SIZE, y + TILE_SIZE);

  endShape(CLOSE);

  stroke(225, 250, 255);
  strokeWeight(2);

  line(
    x + 13,
    y + 6,
    x + 20,
    y + 33
  );
}


function drawLavaRock(
  x,
  y
) {
  noStroke();

  fill(55, 38, 34);

  beginShape();

  vertex(x + 3, y + 10);
  vertex(x + 14, y + 2);
  vertex(x + 32, y + 5);
  vertex(x + 39, y + 20);
  vertex(x + 34, y + 37);
  vertex(x + 12, y + 39);
  vertex(x + 2, y + 27);

  endShape(CLOSE);

  stroke(245, 75, 20);
  strokeWeight(3);

  line(
    x + 13,
    y + 10,
    x + 20,
    y + 22
  );

  line(
    x + 20,
    y + 22,
    x + 30,
    y + 18
  );

  line(
    x + 20,
    y + 22,
    x + 17,
    y + 34
  );
}


function drawStartTile(
  x,
  y
) {
  noStroke();

  fill(45, 175, 75);

  rect(
    x + 3,
    y + 3,
    TILE_SIZE - 6,
    TILE_SIZE - 6,
    7
  );

  fill(255);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(10);

  text(
    "START",
    x + TILE_SIZE / 2,
    y + TILE_SIZE / 2
  );
}


function drawExitTile(
  x,
  y
) {
  push();

  noStroke();

  fill(235, 180, 45);

  rect(
    x + 3,
    y + 3,
    TILE_SIZE - 6,
    TILE_SIZE - 6,
    7
  );

  fill(255, 240, 170);

  circle(
    x + TILE_SIZE / 2,
    y + TILE_SIZE / 2,
    22
  );

  fill(80, 55, 10);

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(9);

  text(
    "EXIT",
    x + TILE_SIZE / 2,
    y + TILE_SIZE / 2
  );

  pop();
}