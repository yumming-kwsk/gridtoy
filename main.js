let cell;
let mode = 0;

function setup() {
  createCanvas(1080, 1920);
  cell = width / 5;
  showPattern();
}

function draw() {

}

function pattern1() {
  document.body.style.background = "#e5deff";
  blendMode(BLEND);
  let palette = ['#ff99dc','#0d0d55','#d9f103','#ab96ff'];
  background('#e5deff');

  function gx(col){
    return col * cell;
  }
  function gy(row){
    return row * cell;
  }

  noStroke();

  fill(palette[0]);
  rect(gx(0),gy(5),cell,cell*3,cell/2);
  rect(gx(1),gy(4),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(0),cell*5,cell,cell/2,0,cell/2);
  rect(gx(4),gy(2),cell,cell*2,cell/2);

 fill(palette[3]);
  rect(gx(3),gy(4),cell,cell*4,cell/2);

  fill(palette[1]);
  rect(gx(2),gy(1),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(0),cell,cell*6,cell/2,0,cell/2,0);
  rect(gx(2),gy(3),cell,cell*2,cell/2);
  rect(gx(4),gy(5),cell*2,cell,cell/2);
  rect(gx(2),gy(6),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(4),gy(1),cell,cell*3,cell/2,0,cell/2,0);

  fill(palette[2]);
  rect(gx(1),gy(1),cell,cell*3,cell/2,0,cell/2,0);
  rect(gx(3),gy(2),cell,cell*2,cell/2,0,cell/2,0);
  rect(gx(4),gy(6),cell,cell*3,cell/2);
  rect(gx(1),gy(7),cell*3,cell,0,cell/2);
  circle(gx(0)+cell/2,gy(4)+cell/2,cell);
  circle(gx(2)+cell/2,gy(5)+cell/2,cell);
  circle(gx(4)+cell/2,gy(1)+cell/2,cell);

  fill(palette[3]);
  rect(gx(0),gy(2),cell*3,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(8),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(1),gy(5),cell,cell*2,cell/2,0,cell/2,0);
  circle(gx(3)+cell/2,gy(0)+cell/2,cell);
  circle(gx(3)+cell/2,gy(3)+cell/2,cell);

  fill(palette[0]);
  rect(gx(2),gy(7),cell,cell*2,cell/2,0,cell/2,0);
  rect(gx(3),gy(4),cell*2,cell,0,cell/2);
  circle(gx(4)+cell/2,gy(6)+cell/2,cell);
  circle(gx(2)+cell/2,gy(2)+cell/2,cell);

  fill(palette[1]);
  
  circle(gx(3)+cell/2,gy(8)+cell/2,cell);
}

function pattern2() {
  document.body.style.background = "#fffef2";
 background('#fffef2');

 let palette = ['#ffa3b4','#7fe8ff','#FCF033'];

  function gx(col){
    return col * cell;
  }
  function gy(row){
    return row * cell;
  }

  noStroke();
  blendMode(MULTIPLY);

  fill(palette[0]);
  rect(gx(0),gy(5),cell,cell*4,cell/2);
  rect(gx(1),gy(3),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(1),gy(0),cell*3,cell,cell/2,0);
  rect(gx(2),gy(5),cell,cell*3,cell/2,0,cell/2,0);
  rect(gx(3),gy(4),cell*2,cell,0,cell/2);
  circle(gx(4)+cell/2,gy(7)+cell/2,cell);
  circle(gx(4)+cell/2,gy(1)+cell/2,cell);
  circle(gx(0)+cell/2,gy(0)+cell/2,cell);
  circle(gx(3)+cell/2,gy(3)+cell/2,cell);

  fill(palette[1]);
  rect(gx(4),gy(1),cell,cell*3,cell/2);
  rect(gx(0),gy(4),cell*2,cell,cell/2);
  rect(gx(2),gy(1),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(0),cell,cell*4,cell/2);
  rect(gx(2),gy(2),cell,cell*3,cell/2);
  rect(gx(4),gy(5),cell*2,cell,cell/2);
  rect(gx(1),gy(6),cell*4,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(8),cell*4,cell,cell/2,0,cell/2,0);

  fill(palette[2]);
  rect(gx(1),gy(1),cell,cell*2,cell/2,cell/2);
  rect(gx(3),gy(1),cell,cell*2,cell/2,0,cell/2,0);
  rect(gx(4),gy(6),cell,cell*3,cell/2);
  rect(gx(3),gy(4),cell,cell*4,cell/2);
  rect(gx(0),gy(7),cell*2,cell,0,cell/2);
  rect(gx(3),gy(0),cell*2,cell,0,cell/2);
  circle(gx(0)+cell/2,gy(4)+cell/2,cell);
  circle(gx(0)+cell/2,gy(1)+cell/2,cell);
  circle(gx(2)+cell/2,gy(2)+cell/2,cell);
  circle(gx(1)+cell/2,gy(5)+cell/2,cell);
  circle(gx(3)+cell/2,gy(8)+cell/2,cell);
}

function pattern3() {
  document.body.style.background = "#0c0c2c";
  blendMode(BLEND);
  background('#0c0c2c');
  let palette = ['#ff92a1','#46ff93','#ffffff'];
  function gx(col){
    return col * cell;
  }
  function gy(row){
    return row * cell;
  }

  strokeWeight(8);
  noFill();

  stroke(palette[0]);
  rect(gx(0),gy(5),cell,cell*4,cell/2);
  rect(gx(1),gy(3),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(1),gy(0),cell*3,cell,cell/2,0);
  rect(gx(2),gy(5),cell,cell*4,cell/2,0,cell/2,0);
  rect(gx(3),gy(4),cell*2,cell,0,cell/2);
  rect(gx(4),gy(7),cell,cell,cell/2);
  circle(gx(4)+cell/2,gy(1)+cell/2,cell);
  circle(gx(0)+cell/2,gy(0)+cell/2,cell);
  circle(gx(3)+cell/2,gy(3)+cell/2,cell);

  stroke(palette[1]);
  rect(gx(4),gy(1),cell,cell*3,cell/2);
  rect(gx(2),gy(1),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(0),cell,cell*4,cell/2);
  rect(gx(2),gy(2),cell,cell*3,cell/2);
  rect(gx(4),gy(5),cell,cell,cell/2);
  rect(gx(1),gy(6),cell*2,cell,cell/2,0,cell/2,0);
  rect(gx(0),gy(8),cell*4,cell,cell/2,cell/2);

  stroke(palette[2]);
  rect(gx(0),gy(4),cell*2,cell,cell/2);
  rect(gx(1),gy(1),cell,cell*2,cell/2,cell/2);
  rect(gx(3),gy(1),cell,cell*2,cell/2,0,cell/2,0);
  rect(gx(4),gy(6),cell,cell*3,cell/2);
  rect(gx(3),gy(4),cell,cell*4,cell/2);
  rect(gx(0),gy(7),cell*2,cell,0,cell/2);
  rect(gx(3),gy(0),cell*2,cell,0,cell/2);
  circle(gx(0)+cell/2,gy(1)+cell/2,cell);
  circle(gx(2)+cell/2,gy(2)+cell/2,cell);
  circle(gx(1)+cell/2,gy(5)+cell/2,cell);
  circle(gx(3)+cell/2,gy(8)+cell/2,cell);

}

function showPattern() {

  if (mode === 0) {
    pattern1();
  }

  if (mode === 1) {
    pattern2();
  }

  if (mode === 2) {
    pattern3();
  }

}

function mousePressed() {

  mode++;

  if (mode > 2) {
    mode = 0;
  }

  showPattern();
}