let eyeSize;
let noseW;
let noseH;

function setup() {
  const canvas = createCanvas(500, 500);
  canvas.parent('sketch-container');
  pixelDensity(1);
  generateStar();
}

function draw() {
  background(255);

  let starW = map(mouseX, 0, width, 220, 320);
  let starH = map(mouseY, 0, height, 170, 300);

  let starR = map(mouseX, 0, width, 245, 180);
  let starG = map(mouseY, 0, height, 238, 200);
  let starB = map(mouseX, 0, width, 160, 255);

  drawStar(
    width / 2,
    height / 2,
    starW,
    starH,
    starR,
    starG,
    starB
  );
}

function generateStar() {
  eyeSize = random(12, 20);
  noseW = random(40, 55);
  noseH = random(22, 38);
}

function drawStar(x, y, starW, starH, r, g, b) {
  push();
  translate(x, y);

  stroke(0);
  strokeWeight(4);

  if (mouseY > height * 0.8) {
    fill(255, 90, 90);
  } else if (mouseX > width * 0.8) {
    fill(255, 245, 170);
  } else {
    fill(r, g, b);
  }

  beginShape();
  vertex(0, -starH / 2);
  vertex(starW * 0.18, -starH * 0.18);
  vertex(starW / 2, -starH * 0.12);
  vertex(starW * 0.25, starH * 0.08);
  vertex(starW * 0.35, starH / 2);
  vertex(0, starH * 0.28);
  vertex(-starW * 0.35, starH / 2);
  vertex(-starW * 0.25, starH * 0.08);
  vertex(-starW / 2, -starH * 0.12);
  vertex(-starW * 0.18, -starH * 0.18);
  endShape(CLOSE);

  if (mouseY > height * 0.8) {
    fill(255, 80, 80);
    stroke(0);
    strokeWeight(4);

    triangle(
      -50, -starH / 2 + 20,
      -25, -starH / 2 - 35,
      -10, -starH / 2 + 10
    );

    triangle(
      50, -starH / 2 + 20,
      25, -starH / 2 - 35,
      10, -starH / 2 + 10
    );
  }

  if (mouseX > width * 0.8 && mouseY <= height * 0.8) {
    noFill();
    stroke(255, 210, 50);
    strokeWeight(7);
    ellipse(0, -starH / 2 - 30, 100, 25);
  }

  stroke(0);
  strokeWeight(3);

  let eyeSpace = starW * 0.16;

  fill(255);
  ellipse(-eyeSpace, -20, eyeSize + 8, eyeSize + 8);
  ellipse(eyeSpace, -20, eyeSize + 8, eyeSize + 8);

  let pupilX = map(mouseX, 0, width, -4, 4);
  let pupilY = map(mouseY, 0, height, -4, 4);

  fill(0);
  ellipse(
    -eyeSpace + pupilX,
    -20 + pupilY,
    eyeSize,
    eyeSize
  );

  ellipse(
    eyeSpace + pupilX,
    -20 + pupilY,
    eyeSize,
    eyeSize
  );

  fill(255, 160, 190);
  ellipse(0, 10, noseW, noseH);

  let mouthW = map(mouseY, 0, height, 10, 45);
  let mouthH = map(mouseY, 0, height, 5, 25);

  fill(255, 160, 190);
  ellipse(0, 42, mouthW, mouthH);

  pop();
}

function mousePressed() {
  generateStar();
}
