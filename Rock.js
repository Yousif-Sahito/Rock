let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const showWinner = (userWin, userChoice, compChoice) => {
        if (userWin) {
                    userScore++;
                    userScorePara.textContent = userScore;
                    msg.textContent = `You win! Your ${userChoice} beats ${compChoice}`;
                    msg.style.backgroundColor = "green";
        } else {
                    compScore++;
                    compScorePara.textContent = compScore;
                    msg.textContent = `You lost! ${compChoice} beats your ${userChoice}`;
                    msg.style.backgroundColor = "red";
        }
};

const drawGame = () => {
        msg.textContent = "It's a draw. Play again!";
        msg.style.backgroundColor = "#081b31";
};

const genCompChoice = () => {
        const options = ["rock", "paper", "scissors"];
        const ranIdx = Math.floor(Math.random() * options.length);
        return options[ranIdx];
};

const playGame = (userChoice) => {
        const compChoice = genCompChoice();
        if (userChoice === compChoice) {
                    drawGame();
                    return;
        }

        const userWin =
                    (userChoice === "rock" && compChoice === "scissors") ||
                    (userChoice === "paper" && compChoice === "rock") ||
                    (userChoice === "scissors" && compChoice === "paper");
        showWinner(userWin, userChoice, compChoice);
};

choices.forEach((choice) => {
        choice.addEventListener("click", () => {
                    playGame(choice.getAttribute("id"));
        });
});
