function drawHowToPlayScreen() {
  background(
    15,
    20,
    28
  );

  drawHelpBackground();

  fill(
    230,
    185,
    80
  );

  textAlign(
    CENTER
  );

  textStyle(
    BOLD
  );

  textSize(48);

  text(
    "How to Play",
    GAME_WIDTH / 2,
    85
  );

  fill(215);

  textStyle(
    NORMAL
  );

  textSize(18);

  text(
    "Learn the basics before beginning your journey.",
    GAME_WIDTH / 2,
    120
  );

  drawInstructionCard(
    150,
    175,
    460,
    150,
    "1",
    "Choose a Level",
    "Select one of the six pieces of the Armor of God."
  );

  drawInstructionCard(
    670,
    175,
    460,
    150,
    "2",
    "Enter the Maze",
    "Begin at the green START tile and look for the exit."
  );

  drawInstructionCard(
    150,
    365,
    460,
    150,
    "3",
    "Find the Correct Path",
    "Travel through the open paths and avoid the maze walls."
  );

  drawInstructionCard(
    670,
    365,
    460,
    150,
    "4",
    "Reach the Exit",
    "Complete the maze by reaching the golden exit tile."
  );

  fill(195);

  textAlign(
    CENTER
  );

  textStyle(
    NORMAL
  );

  textSize(17);

  text(
    "Press ESC to return to the title screen",
    GAME_WIDTH / 2,
    655
  );
}


function drawHelpBackground() {
  noStroke();

  for (
    let i = 0;
    i < 10;
    i++
  ) {
    fill(
      210,
      165,
      60,
      12
    );

    circle(
      75 + i * 145,
      100 + (i % 3) * 245,
      150
    );
  }

  stroke(
    230,
    185,
    80,
    25
  );

  strokeWeight(2);

  for (
    let x = 0;
    x < GAME_WIDTH;
    x += 80
  ) {
    line(
      x,
      0,
      x + 200,
      GAME_HEIGHT
    );
  }
}


function drawInstructionCard(
  x,
  y,
  w,
  h,
  number,
  title,
  instructions
) {
  push();

  fill(
    18,
    28,
    40,
    235
  );

  stroke(
    150,
    115,
    50
  );

  strokeWeight(3);

  rect(
    x,
    y,
    w,
    h,
    12
  );

  noStroke();

  fill(
    210,
    165,
    60
  );

  circle(
    x + 55,
    y + h / 2,
    65
  );

  fill(
    20,
    25,
    30
  );

  textAlign(
    CENTER,
    CENTER
  );

  textStyle(
    BOLD
  );

  textSize(30);

  text(
    number,
    x + 55,
    y + h / 2
  );

  textAlign(
    LEFT,
    TOP
  );

  fill(
    245,
    205,
    100
  );

  textStyle(
    BOLD
  );

  textSize(24);

  text(
    title,
    x + 105,
    y + 30
  );

  fill(225);

  textStyle(
    NORMAL
  );

  textSize(17);

  textLeading(24);

  text(
    instructions,
    x + 105,
    y + 70,
    w - 135,
    h - 80
  );

  pop();
}