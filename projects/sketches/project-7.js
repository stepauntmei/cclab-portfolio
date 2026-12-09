//I used ai to help me debug for this project, I ran into some problem for changing the scenes durng this project and cant find why, so i asked ai how do i fix it TT
let scene = 0;
let player;
let objects = [];
let clues = [];
let message = "Explore the room!";
let windowView = -1;
const FLOOR_Y = 390;
function setup() {
	const canvas = createCanvas(800, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);
	player = new Player(380, 475);
	objects = [
		// clues
		new RoomObject(
			45, 350, 290, 160,
			"Bed", "bed",
			true, 0
		),
		
		new RoomObject(
			500, 390, 250, 120,
			"Desk", "desk",
			true, 1
		),
		new RoomObject(
			535, 325, 65, 65,
			"Lamp", "lamp",
			true, 2
		),
		new RoomObject(
			640, 320, 75, 70,
			"Computer", "computer",
			true, 3
		),

    // disturb objects
		new RoomObject(
			350, 335, 65, 175,
			"Plant", "plant",
			false, -1,
			"Just a healthy houseplant. No clue here!"
		),
		new RoomObject(
			425, 350, 60, 40,
			"Books", "books",
			false, -1,
			"Interesting books, but they are not part of the puzzle."
		),
		new RoomObject(
			405, 475, 55, 35,
			"Toy", "toy",
			false, -1,
			"A cute toy, but it is only a distraction."
		)
	];
}

function draw() {
	switch (scene) {
		case 0:
			bedroomScene();
			break;
		case 1:
      puzzleScene();
      break;
		case 2:
			endingScene();
			break;
	}
}

function bedroomScene() {
	background("#F7E4DE");
	drawRoom();
	drawWindowFrame();
	drawDecorations();
	//click
	for (let obj of objects) {
		obj.display();
	}
	player.move();
	player.display();
	drawInterface();
}

//bg
function drawRoom() {
	noStroke();
	//wall
	fill("#F7E4DE");
	rect(0, 0, width, FLOOR_Y);
	//floor
	fill("#DAB59F");
	rect(0, FLOOR_Y, width, height - FLOOR_Y);
	stroke("#C89E89");
	strokeWeight(4);
	line(0, FLOOR_Y, width, FLOOR_Y);
	noStroke();
	stroke("#CBA58F");
	strokeWeight(1);
	
	for (let y = FLOOR_Y + 45; y < height; y += 45) {
		line(0, y, width, y);
	}
	for (let x = 80; x < width; x += 120) {
		line(x, FLOOR_Y, x + 25, height);
	}
	noStroke();
	
}

function drawWindowFrame() {
	const x = 290;
	const y = 55;
	const w = 220;
	const h = 190;
	noStroke();
	fill("#FFFDF8");
	rect(x, y, w, h, 5);
	drawWindow(x + 10, y + 10, w - 20, h - 20, windowView);
	
	stroke("#FFFDF8");
	strokeWeight(8);
	line(x + w / 2, y + 10, x + w / 2, y + h - 10);
	line(x + 10, y + h / 2, x + w - 10, y + h / 2);
	noFill();
	stroke("#E4D2C7");
	strokeWeight(3);
	rect(x, y, w, h, 5);
	noStroke();
}
function drawDecorations() {
	noStroke();
	fill("#D8AAA6");
	rect(95, 115, 115, 135, 4);
	fill("#FFF4EC");
	rect(105, 125, 95, 115);
	fill("#BBD8D2");
	rect(112, 132, 81, 55);
	fill("#96B894");
	triangle(112, 215, 150, 165, 180, 215);
	fill("#7FA886");
	triangle(145, 215, 180, 175, 193, 215);
	fill("#EEC98A");
	circle(175, 150, 22);
	fill("#A77D67");
	rect(420, 382, 70, 8, 3);
	fill("#C9B5D7");
	ellipse(390, 535, 245, 80);
	fill("#B6A0C7");
	ellipse(390, 535, 190, 54);
}

function drawInterface() {
	fill("#4B3D3B");
	noStroke();
	textAlign(LEFT);
	textSize(16);
	text(message, 20, 30);
	textAlign(RIGHT);
	text("Clues: " + clues.length + "/4", 775, 30);
	textAlign(LEFT);
	textSize(13);
	text("Arrow keys to move. Stand near an object and click it.",
		 20,
		 580
		);
	
	if (clues.length === 4) {
		fill("#7A5365");
		textAlign(CENTER);
		textSize(17);
		text("All clues found — click the window!", 400, 275);
	}
	}


function drawWindow(x, y, w, h, view) {
	push();
	translate(x, y);

	drawingContext.save();
	drawingContext.beginPath();
	drawingContext.rect(0, 0, w, h);
	drawingContext.clip();
	scale(w / 200, h / 170);
	noStroke();
	
	if (view === -1) {
		drawDefaultWindow();
	} else if (view === 0) {
		drawDreamWindow();
	} else if (view === 1) {
		drawGardenWindow();
	} else if (view === 2) {
		drawSunsetWindow();
	} else if (view === 3) {
		drawDigitalWindow();
	}
	
	drawingContext.restore();
	pop();
}
	function drawDefaultWindow() {
		fill("#BBDCE8");rect(0, 0, 200, 170);

  //outside
		fill("#CFDED4");
		rect(0, 120, 200, 50);
		fill("#AAB7B2");
		rect(12, 82, 40, 88);
		rect(65, 105, 42, 65);
		rect(120, 75, 32, 95);
		rect(160, 95, 32, 75);
		fill("#FFF0BC");
		for (let i = 0; i < 3; i++) {
			rect(22, 98 + i * 20, 7, 9);
			rect(77, 116 + i * 16, 7, 8);
			rect(130, 90 + i * 21, 7, 9);
		}
	}

function drawDreamWindow() {
	fill("#7776A1");
	rect(0, 0, 200, 170);
	fill("#FFF0B9");
	circle(155, 38, 44);
	fill("#FFFFFF");
	const stars = [
		[18, 25], [45, 60], [75, 35], [105, 70],
		[132, 20], [185, 83], [22, 110], [165, 120],
		[92, 18], [55, 100], [142, 95]
	];
	for (let star of stars) {
		circle(star[0], star[1], 4);
	}
	fill("#B2A2D1");
	ellipse(100, 185, 300, 135);
	fill("#9589BC");
	ellipse(15, 190, 220, 100);
}
	function drawGardenWindow() {
		fill("#C6E6DA");
		rect(0, 0, 200, 170);
		fill("#FFF1B4");
		circle(165, 35, 42);
		fill("#A8CCB5");
		ellipse(60, 165, 230, 120);
		fill("#82B394");
		ellipse(165, 180, 260, 130);
		
		for (let i = 0; i < 7; i++) {
			let flowerX = 15 + i * 29;
			let flowerY = 118 + (i % 2) * 13;
			stroke("#5D9070");
			strokeWeight(3);
			line(flowerX, flowerY, flowerX, 165);
			noStroke();
			fill(i % 2 === 0 ? "#F3B9CC" : "#D5B8E6");
			circle(flowerX, flowerY, 15);
			fill("#FFE49B");
			circle(flowerX, flowerY, 6);
		}
	}

function drawSunsetWindow() {
	noStroke();
	fill("#F4B29D");
	rect(0, 0, 200, 60);
	fill("#E99B91");
	rect(0, 60, 200, 60);
	fill("#D5818E");
	rect(0, 120, 200, 50);
	fill("#FFE2A5");
	circle(100, 92, 70);
	fill("#A7657F");
	ellipse(55, 190, 250, 115);
	fill("#805B79");
	ellipse(170, 195, 280, 130);
}

function drawDigitalWindow() {
	fill("#7186AA");
	rect(0, 0, 200, 170);
	for (let column = 0; column < 5; column++) {
		for (let row = 0; row < 5; row++) {
			if ((column + row) % 2 === 0) {
				fill("#B8C9E7");
			} else {
				fill("#DCCFEC");
			}
			rect(
				column * 40 + 2,
				row * 34 + 2,
        36,
        30
      );
    }
  }

	noFill();
	stroke("#FFF1C2");
	strokeWeight(3);
	line(15, 25, 55, 25);
	line(55, 25, 55, 80);
	line(55, 80, 125, 80);
	line(125, 80, 125, 135);
	line(125, 135, 180, 135);
	noStroke();
	fill("#FFF1C2");
	circle(15, 25, 8);
	circle(55, 80, 8);
	circle(125, 135, 8);
	circle(180, 135, 8);
}

function puzzleScene() {
	background("#F7E4DE");
	fill("#4B3D3B");
	noStroke();
	textAlign(CENTER);
	textSize(26);
	text("The Window Puzzle", 400, 65);
	textSize(15);
	text("Four objects revealed four different worlds.", 400, 100);
	for (let i = 0; i < 4; i++) {
		let x = 250 + (i % 2) * 150;
		let y = 145 + floor(i / 2) * 150;
		drawWindow(x, y, 150, 150, i);
		noFill();
		stroke("#FFFDF8");
		strokeWeight(6);
		rect(x, y, 150, 150);
		noStroke();
	}
	fill("#4B3D3B");
	textSize(16);
	text("Click the completed puzzle to continue", 400, 515);
}

function endingScene() {
	background("#BDE1DF");
	noStroke();
	fill("#FFE2A0");
	circle(650, 115, 105);
	
	// cloudie
	fill("#FFFFFF");
	ellipse(145, 115, 125, 50);
	ellipse(200, 105, 95, 60);
	ellipse(425, 165, 130, 52);
	ellipse(480, 155, 95, 62);
	
	//shan
	fill("#B3D5AF");
	ellipse(180, 590, 650, 390);
	fill("#8DBB9B");
	ellipse(655, 600, 720, 430);
	fill("#EAD2B2");
	beginShape();
	vertex(340, 600);
	vertex(475, 600);
	vertex(430, 390);
	vertex(390, 390);
	endShape(CLOSE);
	
	for (let i = 0; i < 9; i++) {
		let flowerX = 55 + i * 88;
		let flowerY = 455 + (i % 3) * 18;
		stroke("#57876B");
		strokeWeight(3);
		line(flowerX, flowerY, flowerX, flowerY + 36);
		noStroke();
		fill(i % 2 === 0 ? "#F3BFD0" : "#CBB8E3");
		circle(flowerX, flowerY, 18);
		fill("#FFE39B");
		circle(flowerX, flowerY, 7);
	}
	
	fill("#4B3D3B");
	textAlign(CENTER);
	textSize(28);
	text("Details you notice when everything finally shutdown", 400, 65);
	textSize(18);
	text("everything you can see out the window", 400, 330);
	text("things you don't care or notice", 400, 360);
	textSize(15);
	text("Press R to restart", 400, 550);
}

class Player {
	constructor(x, y) {
		this.x = x;
		this.y = y;
		this.w = 35;
		this.h = 57;
		this.size = this.w;
		this.speed = 3;
	}

	//playerrrr
	display() {
		push();
		translate(this.x, this.y);
		noStroke();
		fill("#493630");
		ellipse(17, 12, 34, 32);
		fill("#F3C2A2");
		ellipse(17, 16, 25, 26);
		fill("#382D2A");
		circle(12, 15, 3);
		circle(22, 15, 3);
		fill("#D696AA");
		rect(5, 28, 25, 20, 5);
		fill("#665C75");
		rect(8, 45, 7, 12);
		rect(21, 45, 7, 12);
		pop();
	}
	
	move() {
		if (keyIsDown(LEFT_ARROW)) {
			this.x -= this.speed;
		}
		
		if (keyIsDown(RIGHT_ARROW)) {
			this.x += this.speed;
		}
		
		if (keyIsDown(UP_ARROW)) {
			this.y -= this.speed;
		}
		if (keyIsDown(DOWN_ARROW)) {
			this.y += this.speed;
		}
		this.x = constrain(this.x, 0, width - this.w);

//used ai to understand this part aswell, how to make player only move on ground
    this.y = constrain(
      this.y,
      FLOOR_Y + 12,
      height - this.h - 8
    );
  }
}
//till here, this part ai helped me

class RoomObject {
	constructor( x, y, w, h, name, type, isClue, view, decoyMessage = "") 
	{
		this.x = x; this.y = y; this.w = w;this.h = h; this.name = name; this.type = type; this.isClue = isClue; this.view = view;
    this.decoyMessage = decoyMessage; this.collected = false;
	}
	
	display() {
		noStroke();
		if (this.type === "bed") {
			this.drawBed();
		} else if (this.type === "desk") {
			this.drawDesk();
		} else if (this.type === "lamp") {
			this.drawLamp();
		} else if (this.type === "computer") {
			this.drawComputer();
		} else if (this.type === "plant") {
			this.drawPlant();
		} else if (this.type === "books") {
			this.drawBooks();
		} else if (this.type === "toy") {
			this.drawToy();
		}
		
//point check
		if (this.isClue && this.collected) {
			fill("#75A685");
			circle(this.x + this.w - 12, this.y + 12, 19);
			fill("#FFFFFF");
			textAlign(CENTER, CENTER);
			textSize(13);
			text("✓", this.x + this.w - 12, this.y + 11);}
	}
//bed
	drawBed() {
		fill("#9D7D75");
		rect(this.x, this.y, 26, 145, 10, 10, 2, 2);
		fill("#A8867C");
		rect(this.x + 18, this.y + 55, this.w - 18, 78, 8);
		fill("#FFF0EA");
		rect(
			this.x + 25,
			this.y + 43,
			this.w - 35,
			45,
			12
		);
		fill("#DFA9BA");
		rect(
			this.x + 100,
			this.y + 48,
			this.w - 110,
			72,
			8
		);
		fill("#C98FA6");
		rect(
			this.x + 112,
			this.y + 48,
			18,
			72
		);
		fill("#FFF9F0");
		rect(
			this.x + 34,
			this.y + 50,
			68,
			34,
			12
		);
		
		fill("#795F59");
		rect(this.x + 30, this.y + 130, 12, 30);
		rect(this.x + this.w - 25, this.y + 130, 12, 30);
	}
	
	drawDesk() {
		fill("#B4896D");
		rect(this.x, this.y, this.w, 28, 5);
		fill("#A87960");
		rect(this.x + 16, this.y + 28, 82, 34, 3);
		fill("#6F5146");
		circle(this.x + 82, this.y + 45, 6);
		fill("#9E735C");
		rect(this.x + 18, this.y + 28, 18, 92);
		rect(this.x + this.w - 36, this.y + 28, 18, 92);
	}
	
	drawLamp() {
		fill("#EBCB80");
		triangle(
			this.x + 2, this.y + 35,
			this.x + this.w / 2, this.y,
			this.x + this.w - 2, this.y + 35
		);
		fill("#8C7467");
		rect(this.x + 30, this.y + 35, 6, 23);
		fill("#9C7D6B");
		ellipse(this.x + 33, this.y + 61, 30, 8);
  }

  drawComputer() {
	  fill("#625E69");
	  rect(this.x, this.y, this.w, 52, 6);
	  fill("#ADD1E2");
	  rect(
		  this.x + 6,
		  this.y + 6,
		  this.w - 12,
		  39,
		  2
	  );
	  fill("#625E69");
	  rect(this.x + 33, this.y + 52, 10, 15);
	  rect(this.x + 20, this.y + 66, 36, 5, 3);
  }
	
	drawPlant() {
		fill("#79A88A");
		ellipse(this.x + 30, this.y + 28, 35, 65);
		ellipse(this.x + 15, this.y + 55, 32, 60);
		ellipse(this.x + 48, this.y + 58, 34, 62);
		fill("#609277");
		ellipse(this.x + 32, this.y + 75, 38, 75);
		fill("#C3826F");
		quad(
			this.x + 8, this.y + 105,
			this.x + 57, this.y + 105,
			this.x + 49, this.y + 170,
			this.x + 16, this.y + 170
		);
		fill("#AA6A5D");
		rect(this.x + 5, this.y + 100, 55, 14, 4);
	}
	drawBooks() {
		fill("#8E6E8F");
		rect(this.x, this.y + 25, this.w, 12, 2);
		fill("#6F92A6");
		rect(this.x + 6, this.y + 12, this.w - 10, 12, 2);
		fill("#C88975");
		rect(this.x + 13, this.y, this.w - 18, 12, 2);
	}

  drawToy() {
	  fill("#C39168");
	  circle(this.x + 14, this.y + 9, 14);
	  circle(this.x + 41, this.y + 9, 14);
	  circle(this.x + 27, this.y + 15, 31);
	  fill("#D7AA80");
	  ellipse(this.x + 27, this.y + 29, 35, 31);
	  fill("#3E322D");
	  circle(this.x + 22, this.y + 13, 3);
	  circle(this.x + 32, this.y + 13, 3);
	  circle(this.x + 27, this.y + 20, 4);
  }

  touching() {

	  const interactionRange = 45;
	  return (
		  player.x <
        this.x + this.w + interactionRange &&
		  player.x + player.w >
		  this.x - interactionRange &&
		  player.y <
        this.y + this.h + interactionRange &&
		  player.y + player.h >
        this.y - interactionRange
	  );
  }

  clicked() {
	  if (!this.touching()) {
		  message = "Move closer first!";
		  return;
	  }
	  if (!this.isClue) {
		  message = this.decoyMessage;
		  return;
	  }
	  windowView = this.view;
	  if (!this.collected) {
		  this.collected = true;
		  clues.push(this.name);
		  message =
			  "You found a clue! The window view changed.";
	  } else {
		  message =
			  "You already found this clue, but it still changes the view.";
	  }
  }

  containsMouse() {
	  return (
		  mouseX > this.x &&
		  mouseX < this.x + this.w &&
		  mouseY > this.y &&
		  mouseY < this.y + this.h
	  );
  }
}

function mousePressed() {
	if (scene === 0) {
		for (let obj of objects) {
			if (obj.containsMouse()) {
				obj.clicked();
				return;
			}
		}

		if (
			mouseX > 290 &&
			mouseX < 510 &&
			mouseY > 55 &&
			mouseY < 245
		) {
      if (clues.length === 4) {
        scene = 1;
      } else {
        message =
          "The window is locked. Find all four clues first!";
      }

      return;
    }

    message = "There is nothing useful there.";
  } else if (scene === 1) {
    if (
      mouseX > 250 &&
      mouseX < 550 &&
      mouseY > 145 &&
      mouseY < 445
    ) {
      scene = 2;
    }
  }
}

function keyPressed() {
	if (key === "r" || key === "R") {
		scene = 0;
		clues = [];
		windowView = -1;
		message = "Explore the room!";
		player.x = 380;
		player.y = 475;
		for (let obj of objects) {
			obj.collected = false;
		}
	}
}
