console.log("Hello World!");

function getComputerChoice() {
    randomNum = Math.floor(Math.random()*3)
    switch (randomNum) {
        case 0:
            return "rock";
        case 1: 
            return "paper";
        case 2:
            return "scissors";
        default:
            return "rock";
    }
}


function getHumanChoice() {
    let response = prompt("What's your choice?");
    return response;
}

let humanScore = 0;
let computerScore = 0;

function playRound(humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase();
    if (humanChoice == computerChoice) {
        return "It's a tie! No points awarded"
    } else if (humanChoice == "rock" && computerChoice == "scissors") {
        humanScore++;
        return "You win! Rock beats Scissors!";
    } else if (humanChoice == "rock" && computerChoice == "paper") {
        computerScore++;
        return "You lose! Paper beats Rock!";
    } else if (humanChoice == "scissors" && computerChoice == "paper") {
        humanScore++;
        return "You win! Scissors beats Paper!";
    } else if (humanChoice == "scissors" && computerChoice == "rock") {
        computerScore++;
        return "You lose! Rock beats Scissors!";
    } else if (humanChoice == "paper" && computerChoice == "rock") {
        humanScore++;
        return "You win! Paper beats Rock!";
    } else if (humanChoice == "paper" && computerChoice == "scissors") {
        computerScore++;
        return "You lose! Scissors beats Paper!";
    }
    return;
}

function playGame() {
    count = 0;
    while (count < 5) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        console.log(humanSelection);
        console.log(computerSelection);
        playRound(humanSelection,computerSelection);
        count++;
    }
    return;
}

playGame();

console.log(humanScore);
console.log(computerScore);