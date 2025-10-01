var board = document.querySelector(".board");

var food_row;
var food_column;
var snake_row = 7;
var snake_column = 7;

var velocity_row = 0;
var velocity_column = 0;

var snakeBody = [];

var setIntervalId;
var gameOver;

var gameOverSound = new Audio("./Sounds/gameOver.mp3");
var turnSound = new Audio("./Sounds/turn.mp3");
var eat = new Audio("./Sounds/eat.mp3");

var keys = document.querySelectorAll(".key");

function randomFoodPosition() {
  food_row = Math.floor(Math.random() * 14) + 1;
  food_column = Math.floor(Math.random() * 14) + 1;
}

function moveSnake(e) {
  console.log(e);
  if (e.key === "ArrowUp" && velocity_row != 1) {
    velocity_row = -1;
    velocity_column = 0;
    turnSound.play();
  } else if (e.key === "ArrowDown" && velocity_row != -1) {
    velocity_row = 1;
    velocity_column = 0;
    turnSound.play();
  } else if (e.key === "ArrowLeft" && velocity_column != 1) {
    velocity_row = 0;
    velocity_column = -1;
    turnSound.play();
  } else if (e.key === "ArrowRight" && velocity_column != -1) {
    velocity_row = 0;
    velocity_column = 1;
    turnSound.play();
  }
  main();
}

keys.forEach((key) => {
  key.addEventListener("click", () => moveSnake({ key: key.dataset.key }));
});

function showGameOver() {
  clearInterval(setIntervalId);
  gameOverSound.play();
  document.removeEventListener("keydown", moveSnake);
  turnSound.pause();
}

function main() {
  if (gameOver) {
    return showGameOver();
  }

  if (snake_row === food_row && snake_column === food_column) {
    randomFoodPosition();
    eat.play();
    snakeBody.push([food_row, food_column]);
  }
  for (var i = snakeBody.length - 1; i > 0; i--) {
    snakeBody[i] = snakeBody[i - 1];
  }
  var sethtml = `<div class="food" style="grid-area: ${food_row}/${food_column};"></div>`;

  snake_row += velocity_row;
  snake_column += velocity_column;
  snakeBody[0] = [snake_column, snake_row];

  for (var i = 0; i < snakeBody.length; i++) {
    sethtml += `<div class="snake-head" id = "div${i}" style="grid-area: ${snakeBody[i][1]}/${snakeBody[i][0]};"></div>`;
    if (
      i != 0 &&
      snakeBody[0][1] === snakeBody[i][1] &&
      snakeBody[0][0] === snakeBody[i][0]
    ) {
      gameOver = true;
    }
  }
  board.innerHTML = sethtml;

  if (
    snake_row <= 0 ||
    snake_row > 14 ||
    snake_column <= 0 ||
    snake_column > 14
  ) {
    gameOver = true;
  }
}

randomFoodPosition();
main();
setIntervalId = setInterval(main, 300);
document.addEventListener("keydown", moveSnake);
function reset() {
  location.reload();
}
