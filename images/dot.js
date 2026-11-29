class Dot {
  constructor(x, y, angle, scl) {
    this.pos = createVector(x, y);
    this.center = createVector(width/2, height/2);
    this.dir = p5.Vector.sub(this.center, this.pos);
    this.maxMag = scl * this.dir.mag();
    this.angle = angle;

  }
  
  update(waveSize, speed) {
    this.oscillation = this.maxMag * waveSize * sin(this.angle);
    this.oscillationDir = p5.Vector.setMag(this.dir, this.oscillation);
    this.newPos = p5.Vector.add(this.pos, this.oscillationDir);

    this.angle += speed;
  }
  
  display(dotSize) {
    noStroke();
    fill(255);
    fill("#564d65");
    square(
      this.newPos.x - dotSize / 2,
      this.newPos.y - dotSize / 2,
      dotSize
    );
  }
}