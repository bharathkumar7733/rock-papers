let playerScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choices button");

const getComputerChoice = () => {
    const options = ["rock", "paper", "scissors"];
    const randIdx = Math.floor(Math.random() * options.length);
    return options[randIdx];
};


const playGame = (playerChoice) => {
    console.log("Player choice =", playerChoice);
    const computerChoice = getComputerChoice();
    console.log("Computer choice =", computerChoice);

    let result = "";

    if (playerChoice === computerChoice) {
        result = "It's a draw!";
    } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "You win!";
        playerScore++;
    } else {
        result = "You lose!";
        computerScore++;
    }

    document.getElementById("result").innerText = result;
    document.getElementById("player-score").innerText = playerScore;
    document.getElementById("computer-score").innerText = computerScore;
};


choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const playerChoice = choice.getAttribute("id");
        playGame(playerChoice); 
    });
});
