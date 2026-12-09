let myHour;
let myMinute;
let mySecond;
let lastSecond = 0;
let bigger = false;

function setup() {
	const canvas = createCanvas(600, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);

	// random starting
	myHour = floor(random(1, 6));
	myMinute = floor(random(0, 60));
	mySecond = floor(random(0, 60));
	lastSecond = millis();
}

function draw() {
	background(35, 39, 54);

	// makin it move
	if (millis() - lastSecond >= 1000) {
		mySecond++;
		lastSecond = millis();

		if (mySecond >= 60) {
			mySecond = 0;
			myMinute++;
		}

		if (myMinute >= 60) {
			myMinute = 0;
			myHour++;
		}
		if (myHour >= 12) {
			myHour = 1;
		}
	}
	push();

	//move with mouse
	translate(mouseX - 300, mouseY - 300);
	translate(300, 300);
	//change size if clicked
	if (bigger == true) {
		scale(1.2);
	} else {
		scale(1);
	}
	translate(-300, -300);

	//draw
	drawHourThreads(myHour);
	drawMinuteThreads(myMinute);
	drawSecondStitches(mySecond);
	pop();
}

//hour color
function drawHourThreads(myHour) {
	let stripeColors = [
		[210, 80, 100],
		[80, 120, 210],
		[220, 170, 70],
		[70, 170, 150],
		[230, 220, 200]
	];

	//hour stipes
	for (let i = 0; i < myHour; i++) {
		let stripeStep = floor(i / 2) + 1;
		let x;

		if (i === 0) {
			x = 293;
		} else if (i % 2 === 1) {
			x = 293 - stripeStep * 35;
		} else {
			x = 293 + stripeStep * 35;
		}
		let stripeWidth = [11, 20, 7, 16, 25, 9][i % 6];
		let c = stripeColors[i % stripeColors.length];
		noStroke();
		fill(c[0], c[1], c[2], 100);
		rect(x, 80, stripeWidth, 440);
		stroke(c[0], c[1], c[2], 180);
		strokeWeight(1);
		line(x + 2, 80, x + 2, 520);
		stroke(255, 40);
		line(x + stripeWidth - 2, 80, x + stripeWidth - 2, 520);

		for (let y = 85; y < 520; y += 12) {
			stroke(c[0], c[1], c[2], 60);
			line(x, y, x + stripeWidth, y);
		}
	}
}

// mins
function drawMinuteThreads(myMinute) {
	let startY = 100;
	let textileHeight = 400;
	for (let i = 0; i < myMinute; i++) {
		let y = startY + (i / 60) * textileHeight;
		let wave = sin(i * 1.7) * 8;
		let r;
		let g;
		let b;

		// color
		if (i % 5 === 0) {
			r = 230;
			g = 68;
			b = 100;
		} else if (i % 5 === 1) {
			r = 247;
			g = 174;
			b = 52;
		} else if (i % 5 === 2) {
			r = 70;
			g = 182;
			b = 174;
		} else if (i % 5 === 3) {
			r = 107;
			g = 137;
			b = 206;
		} else {
			r = 222;
			g = 112;
			b = 173;
		}
		noFill();
		stroke(r, g, b, 180);
		strokeWeight(1 + (i % 4) * 0.5);
		beginShape();
		// minutes wavey thread

		for (let x = 70; x <= 530; x += 10) {
			let uneven = sin(x * 0.04 + i) * 3;
			vertex(x, y + uneven + wave);
		}
		endShape();
		stroke(r, g, b, 60);
		strokeWeight(4);
		beginShape();

		for (let x = 70; x <= 530; x += 15) {
			let uneven = sin(x * 0.04 + i) * 3;
			vertex(x, y + uneven + wave);
		}
		endShape();
	}
}

// seconds
function drawSecondStitches(mySecond) {
	for (let i = 0; i < mySecond; i++) {
		let column = i % 10;
		let row = floor(i / 10);
		let x = 105 + column * 43;
		let y = 140 + row * 65;
		x += sin(i * 4.3) * 8;
		y += cos(i * 2.7) * 5;

		push();
		translate(x, y);
		rotate(sin(i * 2.5) * 0.6);

		if (i % 4 === 0) {
			stroke(255, 230, 210);
		} else if (i % 4 === 1) {
			stroke(230, 68, 100);
		} else if (i % 4 === 2) {
			stroke(247, 174, 52);
		} else {
			stroke(70, 182, 174);
		}
		strokeWeight(2);
		let stitchLength = 5 + (i % 4) * 2;

		line(-stitchLength, 0, stitchLength, 0);
		line(0, -2, 0, 2);

		pop();
	}
}

// press mouse
function mousePressed() {
	if (bigger == false) {
		bigger = true;
	} else {
		bigger = false;
	}
}
