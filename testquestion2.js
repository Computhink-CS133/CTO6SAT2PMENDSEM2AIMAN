
let pokemons = ["Pikachu","Raichu","Bulbasaur","Mewtwo","Charizard"];
let yPos;

function setup(){
    createCanvas(200, 300);
    fill("pink");
    textAlign(CENTER,CENTER);
    textSize(20);
    yPos = 40;
}
function draw() {
    for(i=0;i<5;i++){
        text(pokemons[i],150,(i+1)*yPos);
        fill("pink");
        console.log(pokemons[i]);
    }
}
