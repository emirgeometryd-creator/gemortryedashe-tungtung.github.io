const player = document.getElementById("player");
const spike = document.getElementById("spike");
const scoreText = document.getElementById("score");
const music = document.getElementById("music");

let gameStarted = false;

let speed = 4.5;
let spikeX = 900;

let score = 0;
let mode = "easy";

let y = 0;
let velocityY = 0;

let gravity = -0.8;
let jumpForce = 15;

let grounded = true;

let rotation = 0;

function startGame(selectedMode){

  mode = selectedMode;

  document.getElementById("menu").style.display = "none";
  document.getElementById("game").style.display = "block";

  player.style.background =
    document.getElementById("skinSelect").value;

  score = 0;
  spikeX = 900;
  y = 0;
  velocityY = 0;
  grounded = true;
  rotation = 0;

  scoreText.innerText = "0%";

  if(mode==="easy") speed = 4.5;
  if(mode==="medium") speed = 6;
  if(mode==="hard") speed = 8;
  if(mode==="infinite") speed = 5.5;

  music.currentTime = 0;
  music.play();

  gameStarted = true;

  requestAnimationFrame(gameLoop);
}

document.addEventListener("keydown", e => {

  if(e.code === "Space" && gameStarted){

    if(grounded){

      velocityY = jumpForce;
      grounded = false;

    }

  }

});

function gameLoop(){

  if(!gameStarted) return;

  // Physics

  velocityY += gravity;
  y += velocityY;

  if(y <= 0){

    y = 0;
    velocityY = 0;
    grounded = true;

    rotation = Math.round(rotation/90)*90;
  }

  if(!grounded){
    rotation += 6;
  }

  player.style.bottom = y + "px";
  player.style.transform =
    `rotate(${rotation}deg)`;

  // Spike movement

  spikeX -= speed;
  spike.style.left = spikeX + "px";

  if(spikeX < -60){

    spikeX = 900;

    score++;

    if(mode !== "infinite"){

      scoreText.innerText = score + "%";

      if(score >= 100){

        alert("LEVEL COMPLETE!");

        gameStarted = false;

        document.getElementById("game").style.display = "none";
        document.getElementById("menu").style.display = "block";

        music.pause();

        return;
      }

    } else {

      scoreText.innerText = score;

      if(score % 10 === 0){
        speed += 0.5;
      }

    }

  }

  // Collision

  if(
    spikeX > 90 &&
    spikeX < 150 &&
    y < 45
  ){
    die();
    return;
  }

  requestAnimationFrame(gameLoop);
}

function die(){

  gameStarted = false;

  player.classList.add("dead");

  music.pause();

  setTimeout(() => {

    player.classList.remove("dead");

    document.getElementById("game").style.display = "none";
    document.getElementById("menu").style.display = "block";

  },300);

}