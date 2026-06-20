let input = document.querySelector("input");
let button = document.querySelector("button");
let result = document.querySelector(".result");
let attempts = document.querySelector(".attempts");

let secretNumber = Math.floor(Math.random() * 10) + 1;;
let count = 0;

button.addEventListener("click", function(){

    count++;

    let userGuess = Number(input.value);

    if( userGuess === secretNumber )
    {
        result.textContent = "🎉 Correct! You guessed it!";
    }
    else if(userGuess > secretNumber)
    {
        result.textContent = "Too High!";
    }
    else
    {
        result.textContent = "Too Low!";
    }

    attempts.textContent = "Attempts: "+ count;

    input.value = "";

    
});