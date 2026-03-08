
function playGame(userChoice) {
    let computerChoice = getComputerChoice();

    console.log(userChoice, computerChoice);

    if (userChoice === computerChoice){
        alert("Draw");
    } else if (userChoice === "rock" && computerChoice === "scissors"
        || userChoice === "paper" && computerChoice === "rock"
        || userChoice ==="scissors" && computerChoice === "paper"
    ) {
        alert("You Won")
    } else {
        alert("You Lost")
    }
}

function getComputerChoice() {
    let arr = ["rock", "paper", "scissors"];

    let x = Math.random() * 3;

    let random = parseInt(x);

    return arr[random]
}
