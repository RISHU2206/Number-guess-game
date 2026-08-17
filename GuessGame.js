const max =prompt("enter the max number");
console.log(max);

const random = Math.floor(Math.random() * max) + 1;


let guess = prompt("guess the number ");

while(true) {
    if(guess == "quit") {
        console.log("user quit ")
        break;

    }
    if (guess == random){
        console.log ("you are right! congrats!! random number was ",random );
        break;
    } else if (guess < random ) {
        guess = prompt("your guess was too small . please try again ");

    } else {
        guess = prompt("Your guess was too large . Please try again ");
    }
}

    
    
   // else {
   //     guess = prompt("Your guess was wrong . Please try again !!");
   // }

