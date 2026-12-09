function setup() {
	const canvas = createCanvas(900, 600);
	canvas.parent('sketch-container');
	pixelDensity(1);
	noStroke();
}

function draw(){
	background("#75B9E8");
//clouds
	fill ("#d9dcde");
	ellipse (300,100,190,55);
	ellipse (200,70,190,55);
	ellipse (200,120,200,85);
	ellipse (250,120,200,85);
	ellipse (100,30,180,45);
	fill ("#F4F4F0");
	ellipse (100,70,190,55);
	ellipse(220,106,220,65);
	ellipse(400,70,170,60);
	ellipse(600,115,250,70);
	ellipse(700,70,180,50);
	ellipse(500,120,190,30);
	ellipse(150,160,190,40);
	ellipse(100,120,270,60);
	ellipse(500,120,190,30);
	ellipse(300,200,100,50);
	ellipse(700,100,200,100);

//mountain	
	fill("#1e2A30");
	beginShape();
	vertex(0,280);
	vertex(130,245);
	vertex(240,220);
	vertex(350,185);
	vertex(470,150);
	vertex(560,140);
	vertex(680,80);
	vertex(790,50);
	vertex(900,55);
	vertex(900,340);
	vertex(0,340);
	endShape(CLOSE);

//land
	fill("#526449");
	beginShape();
	vertex(0,330);
	vertex(150,330);
	vertex(270,295);
	vertex(400,275);
	vertex(550,270);
	vertex(700,245);
	vertex(900,225);
	vertex(900,350);
	vertex(0,350);
	endShape(CLOSE);

//house	
	fill("#777467");
	quad(400,275,600,240,900,247,500,282);
	fill("#d5d2c7");
	rect(330,270,45,15);
	rect(460,265,25,15);
	rect(490,245,15,25);
	rect(505,260,25,10);
	fill("#65748c");
	rect(392,260,60,38);
	fill("#302f2d");
	rect(515,269,30,25);
//water
	let waterTop= color("#69aaff");
	let waterBottom= color("#B1D1D6");

	for(let y= 330; y<height;y++) 
	{
	let amount= map(y,330,height,0,1);
	let c= lerpColor(waterTop,waterBottom,amount);
	stroke(c);
	line(0,y,width,y);
	}
	noStroke();

//pebbles
	fill("#BEBBB3");
	ellipse(470,525,390,55);
	fill("#8D8B85");
	ellipse(330,535,85,35);
	ellipse(415,520,90,35);
	ellipse(530,535,100,38);
	ellipse(625,520,90,32);
	fill("#D5D2C9");
	ellipse(370,510,70,28);
	ellipse(485,515,75,25);
	ellipse(580,505,70,25);
//fur
	fill("#F1EEE5");
	ellipse(485,455,260,120);
	ellipse(380,455,95,115);
	ellipse(340,440,95,75);
	ellipse(300,455,45,30);
//legs
	fill("#E8E4DA");
	rect(410,485,24,65,8);
	rect(455,490,24,65,8);
	rect(535,490,24,65,8);
	rect(575,485,24,65,8);
//feet
	fill("#3A302D");
	rect(408,542,30,10,4);
	rect(453,547,30,10,4);
	rect(533,547,30,10,4);
	rect(573,542,30,10,4);
//face
	fill("#4f4f4f");
	ellipse(320,430,10,5);
	ellipse(290,430,10,5);
	fill("#de9ead");
	ellipse(300,450,5,5);
	ellipse(285,450,5,5);
//saddle
	fill("#9C3324");
	quad(430, 385, 535, 395, 525, 470, 425, 460);
	fill("#a86243");
	quad(430, 385, 535, 395, 525, 430, 465, 460);
	fill("#9C3324");
	quad(490, 385, 535, 395, 525, 400, 425, 400);
	fill("#C7853D");
	quad(440, 415, 520, 422, 514, 435, 435, 430);
	fill("#32241F");
	rect(450, 440, 70, 25);
//horn
	fill("#595553");
	triangle(325, 410, 305, 380, 300, 415);
	triangle(340, 410, 370, 382, 365, 420);
}
