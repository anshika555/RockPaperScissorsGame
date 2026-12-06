<<<<<<< HEAD
let yourScore=0;
let compScore=0;

const choices = document.querySelectorAll(".sign");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#yourscore");
const compScorePara=document.querySelector("#compscore");

const compChoice=()=>{
   const options=["rock","paper","scissors"];
   const randInx=Math.floor(Math.random()*3); 
   return options[randInx];
}

const showWinner=(userWin,userChoice,computer)=>{
    if (userWin) {
        yourScore++;
        userScorePara.innerText = yourScore;
        msg.innerText = `You win! Your ${userChoice} beats ${computer}`;
        msg.style.backgroundColor = "green";
    } 
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${computer} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
  }
};
const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
};

const playGame=(userChoice) =>{
    console.log("choice selected by you:",userChoice);
    const computer=compChoice();
    console.log("the computer selected:",computer);

    if(userChoice===computer){
       drawGame();
    }
    else{
        let userWin=true;
        
        if(userChoice==="rock"){
            userWin=computer==="paper"? false:true;
        }
        else if(userChoice==="paper"){
            userWin=computer==="scissors"? false:true;
        }
        else{
            userWin=computer==="rock"? false:true;
        }
    showWinner(userWin,userChoice,computer);
    }
}



choices.forEach((sign) =>{
    sign.addEventListener("click",()=>{
        const userChoice=sign.getAttribute("id");
        playGame(userChoice);
    })
})

=======
let yourScore=0;
let compScore=0;

const choices = document.querySelectorAll(".sign");
const msg=document.querySelector("#msg");

const userScorePara=document.querySelector("#yourscore");
const compScorePara=document.querySelector("#compscore");

const compChoice=()=>{
   const options=["rock","paper","scissors"];
   const randInx=Math.floor(Math.random()*3); 
   return options[randInx];
}

const showWinner=(userWin,userChoice,computer)=>{
    if (userWin) {
        yourScore++;
        userScorePara.innerText = yourScore;
        msg.innerText = `You win! Your ${userChoice} beats ${computer}`;
        msg.style.backgroundColor = "green";
    } 
    else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText = `You lost. ${computer} beats your ${userChoice}`;
        msg.style.backgroundColor = "red";
  }
};
const drawGame = () => {
  msg.innerText = "Game was Draw. Play again.";
  msg.style.backgroundColor = "#081b31";
};

const playGame=(userChoice) =>{
    console.log("choice selected by you:",userChoice);
    const computer=compChoice();
    console.log("the computer selected:",computer);

    if(userChoice===computer){
       drawGame();
    }
    else{
        let userWin=true;
        
        if(userChoice==="rock"){
            userWin=computer==="paper"? false:true;
        }
        else if(userChoice==="paper"){
            userWin=computer==="scissors"? false:true;
        }
        else{
            userWin=computer==="rock"? false:true;
        }
    showWinner(userWin,userChoice,computer);
    }
}



choices.forEach((sign) =>{
    sign.addEventListener("click",()=>{
        const userChoice=sign.getAttribute("id");
        playGame(userChoice);
    })
})

>>>>>>> f207dc0ee830d6d0e08727816293cfb0a743b33e
