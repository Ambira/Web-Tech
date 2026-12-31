//print fizz if a number is divisible by 5

function fizz(num) {
    if (num % 5 == 0) {
        console.log("FIZZ");
    
    }
}

function BUZZ(num) {
    if (num % 3 == 0) {
        console.log("BUZZ");
    }
}

function fizzBuzz(num) {
    if (num % 3 == 0 && num % 5 == 0) {
        console.log("FIZZ BUZZ");
    }
}

// // Function calls
// fizz(10);
// BUZZ(9);
// fizzBuzz(15);
