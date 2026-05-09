function setup() {
  createCanvas(400, 400);
}

function draw() {
  background(220);
}
// Interactive p5.js 404 Page

let hiddenText;
let revealDistance = 90;

// Fun fonts
let titleFont = 'Georgia';
let hiddenFont = 'Courier New';

function setup() {
  createCanvas(windowWidth, windowHeight);

  moveHiddenText();

  textFont('Arial');
}

function draw() {

  // Watercolor blue background
  background(135, 195, 240);

  // Watercolor texture
  noStroke();

  for (let i = 0; i < 35; i++) {

    fill(
      90 + random(-10, 10),
      170 + random(-10, 10),
      225 + random(-10, 10),
      12
    );

    ellipse(
      random(180, 400)
    );
  }

  drawCornerText();

  // Eye positions
  let leftEyeX = width / 2 - 130;
  let rightEyeX = width / 2 + 130;
  let eyeY = height / 2;

  drawEye(leftEyeX, eyeY, 150);
  drawEye(rightEyeX, eyeY, 150);

  // Reveal logic
  let reveal =
    dist(mouseX, mouseY, hiddenText.x, hiddenText.y) < revealDistance;

  if (reveal) {

    push();

    textAlign(CENTER, CENTER);
    textFont(hiddenFont);
    textSize(28);

    // Glow effect
    fill(255, 255, 255, 80);
    text("404 page not found", hiddenText.x + 2, hiddenText.y + 2);

    fill(25, 35, 55);
    text("404 page not found", hiddenText.x, hiddenText.y);

    pop();
  }
}

function drawCornerText() {

  push();

  textAlign(LEFT, TOP);
  textFont(titleFont);
  textSize(34);

  // Shadow
  fill(255, 255, 255, 80);
  text("Find the Missing Page", 31, 31);

  // Main text
  fill(20, 45, 75);
  text("Find the Missing Page", 28, 28);

  // Decorative underline
  stroke(20, 45, 75);
  strokeWeight(3);
  line(28, 72, 320, 72);

  pop();
}

function drawEye(x, y, size) {

  // Outer eye shadow
  noStroke();
  fill(0, 30);
  ellipse(x + 8, y + 10, size + 10);

  // Eye white
  fill(255);
  stroke(40);
  strokeWeight(3);

  ellipse(x, y, size, size);

  // Pupil movement
  let angle = atan2(mouseY - y, mouseX - x);

  let pupilOffset = size * 0.22;

  let pupilX = x + cos(angle) * pupilOffset;
  let pupilY = y + sin(angle) * pupilOffset;

  // Iris
  noStroke();

  fill(70, 130, 200);
  ellipse(pupilX, pupilY, size * 0.42);

  // Iris details
  fill(100, 170, 240, 120);
  ellipse(pupilX, pupilY, size * 0.28);

  // Pupil
  fill(0);
  ellipse(pupilX, pupilY, size * 0.18);

  // Eye shine
  fill(255, 230);
  ellipse(pupilX - 12, pupilY - 12, size * 0.09);

  fill(255, 120);
  ellipse(pupilX + 8, pupilY + 8, size * 0.05);
}

function mousePressed() {

  // If revealed and clicked → move text
  let reveal =
    dist(mouseX, mouseY, hiddenText.x, hiddenText.y) < revealDistance;

  if (reveal) {

    if (
      mouseX > hiddenText.x - 120 &&
      mouseX < hiddenText.x + 120 &&
      mouseY > hiddenText.y - 30 &&
      mouseY < hiddenText.y + 30
    ) {
      moveHiddenText();
    }
  }
}

function moveHiddenText() {

  // Keep text farther from center
  let safe = false;

  while (!safe) {

    hiddenText = createVector(
      random(80, width - 220),
      random(100, height - 80)
    );

    let d = dist(hiddenText.x, hiddenText.y, width / 2, height / 2);

    if (d > 320) {
      safe = true;
    }
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
