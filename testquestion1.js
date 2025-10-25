let posX, xSpeed;

function setup(){
    createCanvas(600, 400);
    background(3,190,251);
    posX = width/ 2;
    xSpeed = 5;

}
function draw(){
    background(3,190,251);   
    fill('limegreen');
    circle(posX,200,50);

    posX+=xSpeed;
    if (posX>580){
        xSpeed*=-1
    }
        if (posX<20){
        xSpeed*=-1
    }

    console.log(posX);
}


