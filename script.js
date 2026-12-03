let humanScore = 0;
let computerScore = 0;

function getChoice(choice){
        switch (choice){
        case 0:
            return "rock";
        break;
        case 1: 
            return "paper";
        break;
        case 2:
            return "scissors";
        break;
    }
}

function getComputerChoice () {
    let choice =  Math.floor(Math.random() * 3);
    return getChoice(choice);
}


const buttons = document.querySelectorAll(".btn");
buttons.forEach( btn => {
    btn.addEventListener('click', (event) =>{
        computer = getComputerChoice();
        human = event.currentTarget.textContent.toLowerCase();
        playRound();
    })
});

const display = document.querySelector(".display");

function playRound(){
    clearContainer();
    const displayChoice = document.createElement("h3");
    const displayResults = document.createElement("h3");
    const displayScore = document.createElement("h3");
    if(human == computer){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human;
        displayResults.textContent = "Looks like a tie! Nobody wins.";
    } else if(human == "rock" && computer == "paper"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human
        displayResults.textContent = "Paper beats rock! Computer wins."
        computerScore++;
    } else if(human == "rock" && computer == "scissors"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human;
        displayResults.textContent = "Rock beats scissors! You win."
        humanScore++;
    } else if(human == "paper" && computer == "rock"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human
        displayResults.textContent = "Paper beats rock! You win."
        humanScore++;
    } else if(human == "paper" && computer == "scissors"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human
        displayResults.textContent = "Scissors beats paper! The computer wins."
        computerScore++;
    } else if(human == "scissors" && computer == "rock"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human
        displayResults.textContent = "Rock beats scissors! The computer wins."
        computerScore++;
    } else if(human == "scissors" && computer == "paper"){
        displayChoice.textContent = "The computer chose: " + computer + " and you chose: " + human
        displayResults.textContent = "Scissors beats paper! You win."
        humanScore++;
    }
    displayScore.textContent = "Current Score" + "You: " + humanScore + " Computer: " + computerScore
    display.appendChild(displayChoice);
    display.appendChild(displayResults);
    display.appendChild(displayScore);
    checkWinner();
}

function clearContainer(){
    display.replaceChildren();
}

function checkWinner(){
    const displayWinner = document.createElement("h3");
    if(humanScore == 5){
        displayWinner.textContent = `You win with a score of ${humanScore} 
        Please click one of the buttons to play again`;
        humanScore = 0;
        computerScore = 0;
        display.appendChild(displayWinner);
    } else if(computerScore == 5){
        displayWinner.textContent = `The computer won with a score of ${computerScore}
        Please click one of the buttons to play again`;
        humanScore = 0;
        computerScore = 0;
        display.appendChild(displayWinner);
    }
}