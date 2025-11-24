let userScore = 0;
let compScore = 0;


const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

let showWinner= (userWin,userChoice,compChoice)=>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        console.log("you win!");
        msg.innerText = `You win ! Your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    }else{
        console.log("you lose!");
        compScore++;
        compScorePara.innerText = compScore;
          msg.innerText = `You lost ! ${compChoice} beats your ${userChoice}`;
         msg.style.backgroundColor = "red";
    }
}

let drawGame = ()=>{
    console.log("Game was draw.")
      msg.innerText = "Game was draw ,Play again !"
     msg.style.backgroundColor = "#081b31";
}

const genCompChoice = ()=>{
    const options = ["rock","paper","scissors"];
    const ranIdx = Math.floor(Math.random()*3);
    return options[ranIdx];
}
const playGame = (userChoice)=>{
    console.log("userChoice",userChoice);
    //Generate the computer choice
    const compChoice = genCompChoice();
    console.log("compChoice",compChoice);

    if(userChoice===compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice==="rock"){
        userWin = compChoice==="paper"? false:true;
        }else if(userChoice === "paper"){
            userWin = userChoice==="scissors"?false:true;
        }else{
            userWin= userChoice==="rock"?false:true;

        }
        showWinner(userWin,userChoice,compChoice);

    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});