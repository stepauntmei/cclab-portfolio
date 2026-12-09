let spacing = 12;
let breathing = true;

function setup() {
	const canvas = createCanvas(600, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);
	noStroke();
}

function draw() {
	background(245);

	let time = frameCount * 0.025;

for (let x = 0; x < width; x += spacing) {
	for (let y = 0; y < height; y += spacing) {
		let distance = dist(x, y, 300, 300);
		let wave = sin(distance * 0.035 - time) * 12;
      let dx = x - 300;
      let dy = y - 300;
      let length = sqrt(dx * dx + dy * dy) + 1;
		let newX = x + (dx / length) * wave;
      let newY = y + (dy / length) * wave;

		if (breathing == true) {
			newX += sin(y * 0.025 + time) * 5;
			newY += cos(x * 0.025 + time) * 5;
		} else {
      let mouseDistance = dist(x, y, mouseX, mouseY);
      let pull = max(0, 120 - mouseDistance) / 120;

      newX += (mouseX - x) * pull * 0.35;
      newY += (mouseY - y) * pull * 0.35;
    }

    if ((x / spacing + y / spacing) % 2 == 0) {
      fill(0);
    } else {
      fill(255);
    }

    rect(newX, newY, spacing + 1, spacing + 1);
   }
 }
}

function mousePressed() {
  breathing = false;
}

function mouseReleased() {
  breathing = true;
}
