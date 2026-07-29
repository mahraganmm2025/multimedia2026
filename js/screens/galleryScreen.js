function drawGalleryScreen() {

  background(
    18,
    22,
    30
  );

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

  textSize(52);

  text(
    "Armor Gallery",
    GAME_WIDTH / 2,
    95
  );

  const pieces = [

    "Belt of Truth",

    "Breastplate of Righteousness",

    "Shoes of Peace",

    "Shield of Faith",

    "Helmet of Salvation",

    "Sword of the Spirit"
  ];

  textStyle(
    NORMAL
  );

  textSize(25);

  for (
    let i = 0;
    i < pieces.length;
    i++
  ) {

    fill(230);

    text(
      pieces[i],
      GAME_WIDTH / 2,
      180 +
      i * 65
    );
  }

  fill(180);

  textSize(17);

  text(
    "Press ESC to return",
    GAME_WIDTH / 2,
    655
  );
}