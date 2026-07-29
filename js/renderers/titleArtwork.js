function drawTitleBackground() {
  background(5, 12, 20);

  noStroke();

  for (let i = 0; i < 12; i++) {
    fill(
      30,
      55,
      75,
      18
    );

    circle(
      randomSeededX(i + 5),
      randomSeededY(i + 8),
      250
    );
  }

  fill(
    10,
    20,
    30,
    180
  );

  rect(
    0,
    0,
    GAME_WIDTH,
    GAME_HEIGHT
  );
}

function drawSword() {
  push();

  translate(
    1040,
    300
  );

  scale(1,-1)

  rotate(
    radians(-26)
  );

  stroke(
    90,
    70,
    35
  );

  strokeWeight(4);

  fill(
    210,
    215,
    220
  );

  beginShape();

  vertex(
    -15,
    -200
  );

  vertex(
    0,
    -250
  );

  vertex(
    15,
    -200
  );

  vertex(
    12,
    75
  );

  vertex(
    -12,
    75
  );

  endShape(CLOSE);

  fill(
    185,
    135,
    45
  );

  rectMode(CENTER);

  rect(
    0,
    90,
    95,
    16,
    4
  );

  fill(
    95,
    55,
    30
  );

  rect(
    0,
    135,
    20,
    80,
    6
  );

  fill(
    195,
    145,
    50
  );

  circle(
    0,
    180,
    28
  );

  pop();
}


function drawShield() {
  push();

  translate(
    1010,
    360
  );

  stroke(
    165,
    115,
    35
  );

  strokeWeight(7);

  fill(
    45,
    65,
    75
  );

  beginShape();

  vertex(
    0,
    -120
  );

  vertex(
    90,
    -75
  );

  vertex(
    75,
    55
  );

  vertex(
    0,
    135
  );

  vertex(
    -75,
    55
  );

  vertex(
    -90,
    -75
  );

  endShape(CLOSE);

  stroke(
    205,
    155,
    55
  );

  strokeWeight(10);

  line(
    0,
    -90,
    0,
    95
  );

  line(
    -55,
    -25,
    55,
    -25
  );

  pop();
}


function drawTitle() {
  push();

  textAlign(
    CENTER,
    CENTER
  );

  textStyle(
    BOLD
  );

  fill(
    225,
    185,
    75
  );

  stroke(
    60,
    35,
    10
  );

  strokeWeight(6);

  textSize(42);

  text(
    "THE",
    600,
    125
  );

  textSize(96);

  text(
    "ARMOR",
    600,
    215
  );

  textSize(44);

  text(
    "OF",
    600,
    285
  );

  textSize(96);

  text(
    "GOD",
    600,
    375
  );

  pop();
}