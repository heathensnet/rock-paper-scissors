var humanScore = 0
var computerScore = 0
console.log("human: ", humanScore)
console.log("computer: ", computerScore)

function getHumanChoice(numResult) {
    input = prompt("Choose your weapon","")
    result = input.toLowerCase()

    if (result == "rock") {
        numResult = 0
    } else if (result == "paper") {
        numResult = 1
    } else {
        numResult = 2
    }
//    console.log(numResult)
}

getHumanChoice()
    console.log(`You: I choose ${input}`)


function getComputerChoice() {
    choice = Math.floor(Math.random() * 3)
//    console.log(choice)
    if (choice == 0) {
        output = "rock"
    } else if (choice == 1) {
        output = "paper"
    } else {
        output = "scissors"
    }
}

getComputerChoice()
    console.log(`Computer: I choose ${output}`)