let moodState = 1;

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(20);

  if (moodState === 1) {
    overthinkingState();
  } else if (moodState === 2) {
    regretState();
  } else if (moodState === 3) {
    clarityState();
  }
}
function keyPressed () {
  if (key == '1') moodState = 1;
  if (key == '2') moodState = 2;
  if (key == '3') moodState = 3;
}
// Base face
function drawFace(x, y) {
  fill(220);
  ellipse(x, y, 110, 110);
  fill(0);
  ellipse(x - 18, y - 10, 8, 8);
  ellipse(x + 18, y - 10, 8, 8);
}
// State 1: Overthinking
function overthinkingState () {
  fill(180);
  textSize(14);
  text("thinking...again...", 130, 50);
  // Freeze effect
  if (frameCount % 30 < 20) {
    drawFace(200, 200);
  }
  //Spinning loader
noFill();
stroke(180);
arc(200, 120, 35, 35, radians(frameCount * 5), radians(180 + frameCount * 5));
}
// State 2: Regret
function regretState() {
  fill(150);
  textSize(14);
  text("why did I say that...", 120, 50);

  let shakeX = random(-6, 6);
  let shakeY = random(-6, 6);

  // glitch face
  fill(100);
  ellipse(200 + shakeX, 200 + shakeY, 110, 110);
  // Replay bar
  noStroke();
  fill(200);
  rect(140, 300, frameCount % 120, 8);
  //Ghost trail
  fill(100, 40);
  ellipse(190, 200, 110, 110);
}
// State 3: Clarity 
function clarityState() {
  background(120, 220, 255);
  fill(0);
  textSize(14);
  text("oh wait... it's fine", 130, 50);
  
  //Glow
  noStroke();
  fill(255, 255, 150, 120);
  ellipse(200, 200, 170, 170);
  drawFace(200, 200);
  
  //Smile
  noFill();
  stroke(0);
  arc(200, 220, 40, 25, radians(0), radians(180));
}
