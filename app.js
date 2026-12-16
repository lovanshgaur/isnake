const boardWrapper = document.querySelector(".boardWrapper");
const blockHeight = 50;
const blockWidth = 50;

const cols = Math.floor(boardWrapper.clientWidth / blockWidth);
const rows = Math.floor(boardWrapper.clientHeight / blockHeight);

const blocks = [];
const snake = [
  {
    x: 1,
    y: 3
  }
];
const direction = "left";

for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    const block = document.createElement("block");
    block.classList.add("block");
    block.innerHTML = `${i}-${j}`;
    boardWrapper.appendChild(block);
    blocks[`${i}-${j}`] = block;
  }
}

function render() {
  snake.forEach((elem) => {
    blocks[`${elem.x}-${elem.y}`].classList.add("fill");
    console.log(blocks[`${elem.x}-${elem.y}`]);
  });
}

setInterval(() => {
  let head = null;
  if (direction === "left") {
    head = { x: snake[0].x, y: snake[0].y - 1 };
  } else if (direction === "right") {
    head = { x: snake[0].x, y: snake[0].y + 1 };
  } else if (direction === "down") {
    head = { x: snake[0].x + 1, y: snake[0].y };
  } else if (direction === "top") {
    head = { x: snake[0].x - 1, y: snake[0].y };
  }
  snake.forEach((elem) => {
    blocks[`${elem.x}-${elem.y}`].classList.remove("fill");
    console.log(blocks[`${elem.x}-${elem.y}`]);
  });
  snake.unshift(head);
  snake.pop();

  render();
}, 400);
