let userScore = 0;
let compScore = 0;

const choice = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const getComputerChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const random = Math.floor(Math.random() * 3);
    return options[random];
}

const drawGame = () => {
    console.log("Game was drawn");
    msg.style.innerText = "#081b31";
};

const showWinner = (userWin) => {
    if (userWin) {
        console.log("You Won !");
        msg.innerText = "You Won !";
        msg.style.backGroundColor = "green";
    } else {
        console.log("You ");
        msg.innerText = "You Lost!";
        msg.style.backGroundColor = "red";
    }
}

const playGame = (userChoice) => {

    const compChoice = getComputerChoice();


    if(userChoice === compChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = compChoice === "paper" ? false : true;
        } else if (userChoice === "paper") {
            userWin = compChoice === "scissors" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};



choice.forEach(choice => {
    choice.addEventListener('click', () => {
        const userChoice = choice.getAttribute("id");
        console.log("Choice was Clicked", userChoice);
        playGame(userChoice);
    });
});
