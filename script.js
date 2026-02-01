let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let winner = document.querySelector(".winner");
let newgame = document.querySelector("#new-btn");
let displaywinner = document.querySelector(".top-container");
let turn0 = true;
let result = false;
const winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let count = 0;
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (result !== true) {
      if (turn0) {
        box.innerText = "O";
        turn0 = false;
      } else {
        box.innerText = "X";
        turn0 = true;
      }
      count++;
      box.disabled = true;
      FindWinner();
      if (!result) checkdraw();
    }
  });
});
const disablebtns = () => {
  for (let box of boxes) box.disabled = true;
};
const enablebtns = () => {
  for (let box of boxes) box.disabled = false;
};
const printwinner = (win) => {
  winner.innerText = `Winner is ${win}`;
  displaywinner.classList.remove("hide");
  disablebtns();
};
const checkdraw = () => {
  if (count === 9 && result !== true) {
    winner.innerText = "Game Drawn";
    displaywinner.classList.remove("hide");
    disablebtns();
    result = true;
  }
};
const FindWinner = () => {
  for (let p of winPatterns) {
    let val1 = boxes[p[0]].innerText;
    let val2 = boxes[p[1]].innerText;
    let val3 = boxes[p[2]].innerText;
    if (val1 !== "" && val2 !== "" && val3 !== "") {
      if (val1 === val2 && val2 === val3) {
        printwinner(val1);
        result = true;
        return;
      }
    }
  }
};
const resetgame = () => {
  displaywinner.classList.add("hide");
  turn0 = true;
  enablebtns();
  count = 0;
  result = false;
  for (let box of boxes) box.innerText = "";
};
reset.addEventListener("click", resetgame);
newgame.addEventListener("click", resetgame);
