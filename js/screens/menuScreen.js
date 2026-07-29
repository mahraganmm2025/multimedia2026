function createTitleParticles() {
  for (let i = 0; i < 80; i++) {
    particles.push(
      new Particle()
    );
  }
}


function createMenuButtons() {

  menuButtons = [

    new MenuButton(
      "START GAME",
      120,
      430,
      280,
      58,
      () => {
        gameState =
          GAME_STATES.LEVEL_SELECT;
      }
    ),

    new MenuButton(
      "ARMOR GALLERY",
      120,
      505,
      280,
      58,
      () => {
        gameState =
          GAME_STATES.GALLERY;
      }
    ),

    new MenuButton(
    "HOW TO PLAY",
    120,
    580,
    280,
    58,
    () => {
        gameState =
        GAME_STATES.HOW_TO_PLAY;
    }
    )
  ];
}


function drawMenuScreen() {

  drawTitleBackground();

  for (
    let particle
    of particles
  ) {
    particle.update();
    particle.display();
  }

  drawSword();
  drawShield();

  drawTitle();

  fill(
    235,
    220,
    180
  );

  textAlign(CENTER);

  textSize(23);

  text(
    "PUT ON THE FULL ARMOR \nOF GOD.\nSTAND FIRM.",
    600,
    490
  );

  fill(
    205,
    165,
    75
  );

  textSize(21);

  text(
    "EPHESIANS 6:10-18",
    600,
    600
  );

  for (
    let button
    of menuButtons
  ) {
    button.display();
  }
}