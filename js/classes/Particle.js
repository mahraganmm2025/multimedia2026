class Particle {

  constructor() {
    this.reset();

    this.y =
      random(
        GAME_HEIGHT
      );
  }

  reset() {
    this.x =
      random(
        GAME_WIDTH
      );

    this.y =
      GAME_HEIGHT +
      random(100);

    this.size =
      random(2, 6);

    this.speed =
      random(0.3, 1.2);

    this.drift =
      random(
        -0.4,
        0.4
      );

    this.alpha =
      random(
        80,
        220
      );
  }


  update() {
    this.y -=
      this.speed;

    this.x +=
      this.drift;

    if (
      this.y < -20
    ) {
      this.reset();
    }
  }


  display() {
    push();

    noStroke();

    fill(
      255,
      145,
      45,
      this.alpha
    );

    drawingContext.shadowBlur = 10;

    drawingContext.shadowColor =
      "rgba(255,100,20,0.8)";

    circle(
      this.x,
      this.y,
      this.size
    );

    pop();
  }
}