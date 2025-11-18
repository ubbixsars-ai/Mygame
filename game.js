let score = 0;
const box = document.getElementById("box");
const scoreBoard = document.getElementById("score");

box.onclick = () => {
  score++;
  scoreBoard.innerText = score;
  box.style.backgroundColor = '#' + Math.floor(Math.random() * 16777215).toString(16);
};