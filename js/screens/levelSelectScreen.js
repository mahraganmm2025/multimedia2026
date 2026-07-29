function drawLevelSelectScreen() {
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

  // Subtitle
  fill(220);

  textStyle(NORMAL);
  textSize(18);

  text(
    "Select one of the six Armor of God maze levels.",
    GAME_WIDTH / 2,
    120
  );

  // Draw each level button
  for (let i = 0; i < levels.length; i++) {
    const column = i % 2;
    const row = floor(i / 2);

    const x = 210 + column * 450;
    const y = 190 + row * 115;

    drawLevelButton(
      levels[i].name,
      x,
      y,
      410,
      75
    );
  }

  // Return instruction
  fill(180);
  textStyle(NORMAL);
  textSize(16);

  text(
    "Press ESC to return to the title screen",
    GAME_WIDTH / 2,
    675
  );
}


function drawLevelButton(
  label,
  x,
  y,
  width,
  height
) {
  const mouse = getGameMousePosition();

  const hovered =
    mouse.x >= x &&
    mouse.x <= x + width &&
    mouse.y >= y &&
    mouse.y <= y + height;

  push();

  if (hovered) {
    fill(145, 95, 20);
    stroke(255, 205, 90);

    drawingContext.shadowBlur = 20;
    drawingContext.shadowColor =
      "rgba(255, 190, 60, 0.8)";
  } else {
    fill(18, 28, 40);
    stroke(150, 115, 50);
  }

  strokeWeight(3);

  rect(
    x,
    y,
    width,
    height,
    10
  );

  noStroke();

  fill(
    hovered
      ? 255
      : 235
  );

  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(20);

  text(
    label,
    x + width / 2,
    y + height / 2
  );

  pop();
}