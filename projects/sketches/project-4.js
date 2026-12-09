function setup() {
	const canvas = createCanvas(400, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);
}

function draw() {
	background(255);
	background(250, 247, 242);
	drawLegs(200, 465);
	drawBody(200, 310);
	let sway = map(mouseX, 0, width, -8, 8);
	drawHead(200 + sway, 150);
}

//flowerrrrs
function drawFlower(x, y, size) {
	stroke(0);
	strokeWeight(2);
	let r = map(mouseX, 0, width, 180, 255);
	let g = map(mouseY, 0, height, 150, 230);
	let b = map(mouseX, 0, width, 255, 180);
	fill(r, g, b);
	ellipse(x - size * 0.35, y, size * 0.7, size * 0.45);
	ellipse(x + size * 0.35, y, size * 0.7, size * 0.45);
	ellipse(x, y - size * 0.35, size * 0.45, size * 0.7);
	ellipse(x, y + size * 0.35, size * 0.45, size * 0.7);
	fill(255, 251, 239);
	circle(x, y, size * 0.3);
	fill(225, 216, 178);
}

//leaf
function drawLeaf(x, y, size) {
	stroke(0);
	strokeWeight(2);
	fill(151, 162, 156);
	triangle(x - size * 0.25, y + size * 0.5,x, y - size * 0.5, x + size * 0.25, y + size * 0.5);
}

//4leaf+3flower
function drawHead(x, y) {
	stroke(0);
	strokeWeight(2);

	//4
	drawLeaf(x - 75, y - 30, 65);
	drawLeaf(x - 35, y - 55, 70);
	drawLeaf(x + 35, y - 65, 75);
	drawLeaf(x + 85, y - 25, 65);
	//3
	drawFlower(x - 45, y + 15, 55);
	drawFlower(x + 10, y - 25, 60);
	drawFlower(x + 50, y + 15, 55);
	fill(255);
	//paper
	beginShape();
	fill(183, 193, 212);
	vertex(x - 90, y + 45);
	vertex(x + 90, y + 45);
	vertex(x + 35, y + 120);
	vertex(x - 35, y + 120);
	endShape(CLOSE);
	line(x - 90, y + 45, x - 35, y + 120);
	line(x + 90, y + 45, x + 35, y + 120);
}

//body mid
function drawBody(x, y) {
	stroke(0);
	strokeWeight(3);
	fill(161, 235, 189);
	beginShape();
	vertex(x - 50, y - 70);
	vertex(x - 65, y - 30);
	vertex(x - 70, y + 15);
	vertex(x - 65, y + 45);
	vertex(x - 80, y + 75);
	vertex(x - 70, y + 120);
	vertex(x - 50, y + 140);
	vertex(x + 10, y + 140);
	vertex(x + 20, y + 90);
	vertex(x + 15, y + 40);
	vertex(x + 10, y);
	vertex(x, y - 40);
	vertex(x - 20, y - 70);
	endShape(CLOSE);
	//shell
	ellipse(x + 5, y + 30, 25, 70);
	fill(160, 132, 177);
	ellipse(x + 55, y + 30, 155, 210);
	noFill();
	ellipse(x + 45, y + 50, 105, 125);
	ellipse(x + 45, y + 50, 70, 85);
	ellipse(x + 45, y + 50, 35, 45);

	fill(255);
	circle(x + 75, y - 35, 8);
	circle(x + 90, y - 20, 8);
	noFill();
	line(x + 105, y - 20, x + 125, y + 5);
	circle(x + 130, y + 12, 20);
}

// bottom:legs
function drawLegs(x, y) {
	stroke(0);
	strokeWeight(3);
	fill(157, 145, 190);
	fill(138, 174, 150);	
	beginShape();
	vertex(x - 75, y - 30);
	vertex(x - 25, y - 30);
	vertex(x - 20, y + 90);
	vertex(x - 105, y + 90);
	endShape(CLOSE);
	beginShape();
	vertex(x + 15, y - 30);
	vertex(x + 65, y - 30);
	vertex(x + 100, y + 90);
	vertex(x + 10, y + 90);
	endShape(CLOSE);
	line(x - 50, y - 10, x - 65, y + 40);
	line(x - 65, y + 40, x - 50, y + 65);
	line(x + 45, y - 10, x + 60, y + 20);
	line(x + 60, y + 20, x + 55, y + 70);
}
