function setup() {

    let canvas = createCanvas(400, 400);

    canvas.parent("canvas-holder");
}

function draw() {

    background(40, 20, 60);


    fill(80, 255, 140);
    noStroke();

    ellipse(200, 220, 180, 220);

 
    fill(255);

    ellipse(160, 170, 50, 50);
    ellipse(240, 170, 50, 50);

  
    fill(0);

    ellipse(160, 170, 20, 20);
    ellipse(240, 170, 20, 20);


    fill(0);

    ellipse(200, 250, 80, 40);

 
    fill(255);

    triangle(180, 240, 190, 260, 200, 240);
    triangle(200, 240, 210, 260, 220, 240);

   
    fill(200, 100, 255);

    triangle(130, 90, 160, 140, 180, 110);
    triangle(220, 110, 240, 140, 270, 90);


    stroke(80, 255, 140);
    strokeWeight(15);

    line(120, 220, 60, 260);
    line(280, 220, 340, 260);

  
    line(170, 320, 150, 380);
    line(230, 320, 250, 380);


    noStroke();

    fill(255, 0, 120);

    drawHeart(100, 80, 20);
    drawHeart(300, 70, 20);
}



function drawHeart(x, y, size) {

    ellipse(x - size / 2, y, size);

    ellipse(x + size / 2, y, size);

    triangle(
        x - size,
        y,
        x + size,
        y,
        x,
        y + size * 1.5
    );
}