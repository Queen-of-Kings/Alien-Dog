

function setup() {
  createCanvas(400, 400);
}

function draw() {
  background("rgb(40,15,111)");
  drawRect(120, 200, 160, 50, "rgb(75,194,62)");
  drawCircle(100,170, 100, "rgb(233,0,0)");
  drawLine(280,200, 290, 280, 10, "rgb(61,196,241)");
  drawLine(80, 200, 120, 200, 10, "rgb(14,0,0)");
  drawRect(120, 250, 20, 40, "rgb(133,133,246)");
  drawRect(160, 250, 20, 40, "rgb(101,255,209)");
  drawRect(220, 250, 20, 40, "rgb(230,180,53)")
  drawRect(260, 250, 20, 40, "rgb(244,145,250)");
  drawCircle(80, 160, 20, "rgb(14,0,0)");
  drawCircle(120, 160, 20, "rgb(14,0,0)");
  drawCircle(50, 120, 40, "rgb(231,224,15)");
  drawCircle(150, 120, 40, "rgb(231,224,15)");
  drawCircle(30, 50, 5, "rgb(241,241,228)");
  drawCircle(50, 80, 5, "rgb(241,241,228)");
  drawCircle(300, 70, 5, "rgb(241,241,228)");
  drawCircle(250, 150, 5, "rgb(241,241,228)");
  drawCircle(200, 30, 5, "rgb(241,241,228)");
  drawCircle(50, 350, 5, "rgb(241,241,228)");
  drawCircle(350, 370, 5, "rgb(241,241,228)");
  drawCircle(370, 150, 5, "rgb(241,241,228)");
}

function drawRect(x, y, width, height, color){
  fill(color);
  stroke(color);
  rect(x, y, width, height);
}

function drawCircle(x, y, diameter, color){
  fill(color);
  stroke(color);
  circle(x, y, diameter);
}

function drawLine(x1, y1, x2, y2, weight,color){
  fill(color);
  stroke(color);
  strokeWeight(weight);
  line(x1, y1, x2, y2);
}
