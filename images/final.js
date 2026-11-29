let dots = []; let cols, rows; let size = 8;
let margin = 30;
let waveSizeSlider, waveSpeedSlider, dotSizeSlider;
let textInput;

function setup() {
  createCanvas(400, 600);
  createDiv("Wave size").class("slider-control").child(createSlider(0, 3, 1.5, 0.1).id("wave-size"));
  createDiv("Wave speed").class("slider-control").child(createSlider(0, 0.05, 0.025, 0.001).id("wave-speed"));
  createDiv("Dot size").class("slider-control").child(createSlider(1, 12, 6.5, 0.5).id("dot-size"));
  let textControl = createDiv("Text").class("slider-control");
  textInput = createInput("wave over me");
  textInput.parent(textControl);
  waveSizeSlider = select("#wave-size");
  waveSpeedSlider = select("#wave-speed");
  dotSizeSlider = select("#dot-size");

  cols = (width - margin*2) / size;
  rows = (height - margin*2) / size;
  
  for (let i=0; i<cols; i++) {
    dots[i] = [];
    for (let j=0; j<rows; j++) {
      let x = margin + size/2 + i*size;
      let y = margin + size/2 + j*size;
      let distance = dist(x, y, width/2, height/2);
      let angle = map(distance, 0, width/2, 0, TWO_PI * 3);
      let scl = map(distance, 0, width/2, 0.05, 0.03);
      dots[i][j] = new Dot(x, y, angle, scl);
    }
  }

}

function draw() {
  background(0, 10);
  background("#1a191b");
  
  for (let i=0; i<cols; i++) {
    for (let j=0; j<rows; j++) {
      dots[i][j].update(
        Number(waveSizeSlider.value()),
        Number(waveSpeedSlider.value())
      );
      dots[i][j].display(Number(dotSizeSlider.value()));
    }
  }

  fill("#1a191b");
  let textSpacing = 100;
  textSize(90);
  textFont("fayte-pixel-hard");
  textAlign(CENTER, CENTER);
  for (let y = textSpacing / 2; y < height; y += textSpacing) {
    text(textInput.value(), width / 2, y);
  }
}