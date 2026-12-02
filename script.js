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

function getHumanChoice () {
    let choice  = prompt("Please enter a choice (rock, paper, or scissors): ");
    choice = choice.toLowerCase();
    return choice;
}


function playRound(){
    computer = getComputerChoice();
    human = getHumanChoice();
    if(human == computer){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Looks like a tie! Nobody wins.");
    } else if(human == "rock" && computer == "paper"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Paper beats rock! Computer wins.");
        computerScore++;
    } else if(human == "rock" && computer == "scissors"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Rock beats scissors! You win.");
        humanScore++;
    } else if(human == "paper" && computer == "rock"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Paper beats rock! You win.");
        humanScore++;
    } else if(human == "paper" && computer == "scissors"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Scissors beats paper! The computer wins.");
        computerScore++;
    } else if(human == "scissors" && computer == "rock"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Rock beats scissors! The computer wins.");
        computerScore++;
    } else if(human == "scissors" && computer == "paper"){
        console.log("The computer chose: " + computer + " and you chose: " + human);
        console.log("Scissors beats paper! You win.");
        humanScore++;
    }
    console.log("Current Score");
    console.log("You: " + humanScore + " Computer: " + computerScore);
}


playGame();