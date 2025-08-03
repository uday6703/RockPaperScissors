const buttons = document.querySelectorAll(".choice");
const playerDisplay = document.getElementById("player-choice");
const computerDisplay = document.getElementById("computer-choice");
const resultDisplay = document.getElementById("result");

const playerScoreDisplay = document.getElementById("player-score");
const computerScoreDisplay = document.getElementById("computer-score");

let playerScore = 0;
let computerScore = 0;

const choices = ["rock", "paper", "scissors"];

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const playerChoice = button.dataset.choice;
    const computerChoice = getComputerChoice();
    const result = getResult(playerChoice, computerChoice);

    playerDisplay.textContent = `You chose: ${capitalize(playerChoice)}`;
    computerDisplay.textContent = `Computer chose: ${capitalize(computerChoice)}`;
    resultDisplay.textContent = `Result: ${result}`;

    updateScore(result);
  });
});

function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function getResult(player, computer) {
  if (player === computer) return "It's a Draw!";
  
  switch (player + "-" + computer) {
    case "rock-scissors":
    case "paper-rock":
    case "scissors-paper":
      return "You Win! 🎉";
    default:
      return "You Lose! 😢";
  }
}

function updateScore(result) {
  if (result.includes("Win")) {
    playerScore++;
    playerScoreDisplay.textContent = playerScore;
  } else if (result.includes("Lose")) {
    computerScore++;
    computerScoreDisplay.textContent = computerScore;
  }
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}
