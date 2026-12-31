
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");

let turn = true;   // true = O, false = X

const winningPattern = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

// Handling box clicks
boxes.forEach((box) => {

    box.addEventListener("click", () => {

        if (box.disabled) return;

        if (turn === true) {
            box.innerText = "O";
            turn = false;
        }
        else {
            box.innerText = "X";
            turn = true;
        }

        box.disabled = true;

        if (findWinner()) return;

        let allFilled = true;

        boxes.forEach((box) => {
            if (!box.disabled) {
                allFilled = false;
            }
        });

        if (allFilled === true) {
            msg.innerText = "It's a Draw!";
        }
        else {
            msg.innerText = turn ? "O's turn" : "X's turn";
        }

    });

});

// Checking winning combinations
const findWinner = () => {

    for (let pattern of winningPattern) {

        let pos1 = boxes[pattern[0]].innerText;
        let pos2 = boxes[pattern[1]].innerText;
        let pos3 = boxes[pattern[2]].innerText;

        if (pos1 !== "" && pos1 === pos2 && pos2 === pos3) {

            showWinner(pos1);

            pattern.forEach((index) => {
                boxes[index].classList.add("winner");
            });

            disableAfter();

            return true;
        }
    }

    return false;
};

// Displaying winner
const showWinner = (winner) => {
    msg.innerText = `Congratulations! ${winner} has won the game!`;
};

// Disabling all boxes
const disableAfter = () => {

    boxes.forEach((box) => {
        box.disabled = true;
    });

};

// Resetting the game
const resetGame = () => {

    turn = true;

    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
        box.classList.remove("winner");
    });

    msg.innerText = "O's turn";

};

reset.addEventListener("click", resetGame);
