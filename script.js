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
}



