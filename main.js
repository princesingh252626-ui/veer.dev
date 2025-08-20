const boxs = document.querySelectorAll(".box");
const turnindicator = document.querySelector(".turn-indicator");
const reset = document.querySelector(".reset");
const line = document.querySelector(".line");
let isXturn = true;
let timeOutId = null;
let moveCount = 0;

boxs.forEach((box) => { 
  box.addEventListener("click", () => {
    if (box.innerHTML) return;

    if (isXturn) {
      box.innerHTML =
        "<span class='material-symbols-outlined close'> close </span>";
      turnindicator.innerText = "O Turn";
      isXturn = false;
    } else {
      box.innerHTML =
        "<span class='material-symbols-outlined'> radio_button_unchecked </span>";
      turnindicator.innerText = "X Turn";
      isXturn = true;
    }

    moveCount++;

    if (checkWinner()) return;

    if (moveCount === 9) {
      turnindicator.innerText = "DRAW";
      disableBoxes();
    }
  });
});

const winningCondition = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const lineCombination = {
  "0 1 2": "top-horizontal",
  "3 4 5": "middle-line",
  "6 7 8": "bottom-horizontal",
  "0 3 6": "left-vertical",
  "1 4 7": "middle-vertical",
  "2 5 8": "right-vertical",
  "0 4 8": "left-diagonal",
  "2 4 6": "right-diagonal",
};

const checkWinner = () => {
  for (let element of winningCondition) {
    const [a, b, c] = element;

    const posA = boxs[a].innerText;
    const posB = boxs[b].innerText;
    const posC = boxs[c].innerText;

    if (posA && posA === posB && posA === posC) {
      turnindicator.innerText = posA === "close" ? "X WINNER" : "O WINNER";

      // ✅ Make winning boxes green
      boxs[a].style.backgroundColor = "lightgreen";
      boxs[b].style.backgroundColor = "lightgreen";
      boxs[c].style.backgroundColor = "lightgreen";

      for (let lineClass in lineCombination) {
        if (`${a} ${b} ${c}` === lineClass) {
          line.classList.add(lineCombination[lineClass]);
        }
      }

      disableBoxes();
      return true;
    }
  }
  return false;
};

const disableBoxes = () => {
  boxs.forEach((box) => {
    box.disabled = true;
  });
  timeOutId = setTimeout(() => {
    resetGame();
  }, 5000);
};

reset.addEventListener("click", () => {
  resetGame();
});

const resetGame = () => {
  moveCount = 0;
  boxs.forEach((box) => {
    box.innerHTML = "";
    box.disabled = false;
    box.style.backgroundColor = ""; //  Reset green background
  });
  isXturn = true;
  turnindicator.innerText = "X TURN";
  line.className = "line"; //  Reset line class
  if (timeOutId) {
    clearTimeout(timeOutId);
  }
};
