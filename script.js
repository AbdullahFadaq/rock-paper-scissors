console.log("hello... logged in. \n beeb boop");


let humanScore = 0;
let computerScore = 0;
let gameOver = false;

const displayHumanChoice = document.querySelector(".player-choice .choice");
const displayComputerChoice = document.querySelector(".computer-choice .choice");
const displayResult = document.querySelector(".round-result");
const humanScoreDisplay = document.querySelector(".player-score .score");
const computerScoreDisplay = document.querySelector(".computer-score .score");



function getComputerChoice () {
    const choices = ["rock", "paper", "scissors"]
    //generate a math random number (0<= number <1), multiplies it by 3 (number of array items), and floors it down 
    //so the generated outcomes are 0, 1, or 2 
    let randomChoice = Math.floor(Math.random() * choices.length); 
    return choices[randomChoice];
    
}


document.querySelector(".rock-button").addEventListener("click", () => playRound("rock"));
document.querySelector(".paper-button").addEventListener("click", () => playRound("paper"));
document.querySelector(".scissors-button").addEventListener("click", () => playRound("scissors"));

document.querySelector(".reset-button").addEventListener("click", resetGame);



function playRound(humanChoice){
    //to players from choosing when the game is over
    if(gameOver)
        return ;
    
    const computerChoice = getComputerChoice();

    // displayHumanChoice.textContent = displayChoice(humanChoice);
    // displayComputerChoice.textContent = displayChoice(computerChoice);
    displayHumanChoice.textContent = humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
    displayComputerChoice.textContent = computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);


    //in case of a tie
    if(humanChoice===computerChoice){
        displayResult.innerHTML = "It's a <span class = `winner`>Tie!</span> Both chose "
        +computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1);
    }

    //cases where the player wins
    else if(
        (humanChoice === "rock" && computerChoice === "scissors") || 
        (humanChoice === "paper" && computerChoice === "rock") || 
        (humanChoice === "scissors" && computerChoice === "paper")      
    ) {
         displayResult.innerHTML = "The player <span class = `winner`>Wins! </span>"
         + humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1) + " beats "+computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) ;
         humanScore++;
         humanScoreDisplay.textContent = humanScore;

         if(humanScore === 5){
            gameOver = true; // ends the game
            displayResult.textContent = "Congratulations! You reached 5 points and won the game!";
            displayResult.setAttribute("style", "font-size: 52px; font-weight: bold;");
            setTimeout(resetGame, 3000);
    }
    }


    //cases where the computer wins
    else if(
        (computerChoice === "rock" && humanChoice === "scissors") || 
        (computerChoice === "paper" && humanChoice === "rock") || 
        (computerChoice === "scissors" && humanChoice === "paper")      
    ) {
         displayResult.innerHTML = "You <span class = `winner`>Lost! </span>" 
         +computerChoice.charAt(0).toUpperCase() + computerChoice.slice(1) + " beats "+humanChoice.charAt(0).toUpperCase() + humanChoice.slice(1);
         computerScore++;
         computerScoreDisplay.textContent=computerScore;

        if(computerScore === 5){
            gameOver = true; //ends the game
            displayResult.textContent = "The computer reached 5 points and won the game! Better luck next time.";
            displayResult.setAttribute("style", "font-size: 52px; font-weight: bold;");
            setTimeout(resetGame, 3000);
    }
    }

    

       


}


function resetGame (){
    gameOver = false;

    humanScore = 0;
    computerScore = 0;

    humanScoreDisplay.textContent = humanScore;
    computerScoreDisplay.textContent = computerScore;

    displayHumanChoice.textContent = "-";
    displayComputerChoice.textContent = "-";

    displayResult.textContent = "Make a choice to start the game."

    //removes inline style from displayResult
    displayResult.removeAttribute("style");

}


// function displayChoice(choice){
//     switch(choice){
//         case "rock":
//             return "Rock";
        
//         case "paper":
//             return "Paper";

//         case "scissors":
//             return "Scissors";

//         default:
//             return "-_-"
//     }

// }




// console.log(getComputerChoice());
//  console.log("you picked: "+getHumanChoice());