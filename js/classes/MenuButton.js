class MenuButton {

  constructor(
    label,
    x,
    y,
    w,
    h,
    action
  ) {
    this.label =
      label;

    this.x = x;
    this.y = y;

    this.w = w;
    this.h = h;

    this.action =
      action;
  }


  isHovered() {
    const mouse =
      getGameMousePosition();

    return (
      mouse.x >= this.x &&
      mouse.x <= this.x + this.w &&
      mouse.y >= this.y &&
      mouse.y <= this.y + this.h
    );
  }


  display() {
    const hovered =
      this.isHovered();

    push();

    if (
      hovered
    ) {
      fill(
        145,
        95,
        20
      );

      stroke(
        255,
        205,
        90
      );

      drawingContext.shadowBlur =
        25;

      drawingContext.shadowColor =
        "rgba(255,190,60,0.8)";
    }
    else {
      fill(
        12,
        20,
        28,
        220
      );

      stroke(
        160,
        120,
        55
      );
    }

    strokeWeight(3);

    rect(
      this.x,
      this.y,
      this.w,
      this.h,
      7
    );

    noStroke();

    fill(
      hovered
        ? 255
        : 225
    );

    textAlign(
      CENTER,
      CENTER
    );

    textStyle(BOLD);

    textSize(20);

    text(
      this.label,
      this.x +
      this.w / 2,
      this.y +
      this.h / 2
    );

    pop();
  }


  checkClick(
    mx,
    my
  ) {
    if (
      mx >= this.x &&
      mx <= this.x + this.w &&
      my >= this.y &&
      my <= this.y + this.h
    ) {
      this.action();
    }
  }
}