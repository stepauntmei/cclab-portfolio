// defining everything yee
let days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
let sessionDays = [0, 0, 1, 1, 2, 3, 3, 3, 4, 6];
let times = [11, 22, 8, 0, 14, 7, 17, 19, 20, 19];
let songs = [6, 7, 7, 9, 13, 5, 10, 4, 6, 15];
let moods = ["sleepy", "sleepy", "happy", "calming", "excited", "sleepy", "relaxed", "happy"];
let activities = ["Going to school","Going home","Going to school","Going home","Studying","Going to school","Walking to SoHo", "Going home","Showering","Calling a friend"];
let view = 0;

//canvas
function setup() {
	const canvas = createCanvas(600, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);
	textFont("Arial");
}

function draw() {
	//bg+text
	background(20, 21, 38);
	noStroke();
	textAlign(CENTER);
	fill(255);
	textSize(26);
	text("MY WEEK WITH MUSIC"+"🎶", 300, 45);
	fill(170, 175, 200);
	textSize(12);
	text("Listening habits for Mei"+"😸🤍", 300, 67);

	//total calculate
	let total = 0;
	for (let i = 0; i < songs.length; i++) {
		total += songs[i];
	}
	//total 82
	fill(255);
	textSize(36);
	text(total, 300, 122);
	fill(180);
	textSize(12);
	text("SONGS LISTENED TO", 300, 143);
	//strokes for the week graph
	stroke(65, 67, 90);
	strokeWeight(1);

	for (let i = 0; i < 7; i++) {
   let x = 75 + i * 75;
   line(x, 185, x, 485);
	}
	noStroke();

	//data blob sizing, 
	for (let i = 0; i < songs.length; i++) {
		let x = 75 + sessionDays[i] * 75;
		let y = map(times[i], 0, 23, 190, 470);
		let size = songs[i] * 3;

		// blob movement up and down
		let movement = sin(frameCount * 0.025 + i) * 5;

		// colors for blob
		let r = 140;
		let g = 175;
		let b = 255;
		if (view === 1) {
			if (moods[i] === "happy" || moods[i] === "excited") { r = 255; g = 155; b = 190;} 
			else if (moods[i] === "sleepy" || moods[i] === "tired") { r = 145; g = 155; b = 255;
			} else {r = 140; g = 230; b = 205;
			}
		}
		//deco the blob
		noStroke();
		fill(r, g, b, 35);
		circle(x, y + movement, size + 25);
		fill(r, g, b, 75);
		circle(x, y + movement, size + 12);
		fill(r, g, b, 220);
		circle(x, y + movement, size);
		fill(255);
		textSize(10);
		text(songs[i], x, y + movement + 3);
	}

	for (let i = 0; i < days.length; i++) {
		fill(210);
		textSize(12);
		text(days[i], 75 + i * 75, 510);
	}
	fill(170);
	textSize(11);

	if (view === 0) {
		text("VIEW 1 — The FREQUENCY", 300, 550);
	} 
	else {
		text("VIEW 2 — The MOOD", 300, 550);

		//happy
		fill(255, 155, 190);
		circle(150, 572, 9);
		fill(200);
		text("Happy", 183, 576);
		//sleepy
		fill(145, 155, 255);
		circle(280, 572, 9);
		fill(200);
		text("Sleepy", 315, 576);
		//calmmm
		fill(140, 230, 205);
		circle(410, 572, 9);
		fill(200);
		text("Calm", 440, 576);
	}

	fill(140);
	textSize(10);
	text("Click to view my mood!", 300, 595);
}
//press
function mousePressed() {
	if (view === 0) 
	{
		view = 1;
	} 

	else {
		view = 0;
	}
}
