
let x,y,d;
let offSet = 0;
let numCircles = 10;
let spacing;
let offSetAmount;
let colorPalette = ['#F5C02B', '#F28D35', '#F25C54', '#A23E48', '#5F0F40', '#9A031E', '#FB8B24', '#FFB627', '#F3D250', '#C1D37F'];

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);

  x = width / 2;
  y = height / 2;

  d = width;

  spacing = d/numCircles;

  offSetAmount = spacing;

}

function draw() {

  d = width;
  offSet = 0;
  offSetAmount = spacing;


  for (let i = 0; i < numCircles; i++) 
  {
    fill(colorPalette[i]);

    ellipse(x + offSet, y, d);
    d = d - spacing;

    offSet += offSetAmount;

    if (offSet > spacing || offSet < -spacing)
    {
      offSetAmount = -offSetAmount;
    }

  }

}
