// part 1: Declaring and Invoking Functions
function greet(name) {
    return "Hello, " + name + "!";
}
console.log(greet("Alice")); // Output: Hello, Alice!
console.log(greet("John")); // Output: Hello, John!

// part 2: Function Expression Eample
const add = function(a, b) {
    return a + b;
};
console.log(add(5, 3)); // Output: 8
console.log(add(10, 20)); // Output: 30

//Simple function: square 
function square(number) {
    return number * number;
}   
console.log(square(4)); // Output: 16
console.log(square(9)); // Output: 81


// part 2: Working with Parameters and add two numbers
function multiply(x, y) {
    return x * y;
}
console.log(multiply(6, 7)); // Output: 42
console.log(multiply(3, 4)); // Output: 12

// Add two numbers
function addNumbers(num1, num2) {
    return num1 + num2;
}
console.log(addNumbers(15, 25)); // Output: 40
console.log(addNumbers(100, 200)); // Output: 300


// Part 3: Function scope

// Example of nested function scope
function outerFunction() {
    let outerVar = "I'm outside!";
    
    function innerFunction() {
        let innerVar = "I'm inside!";
        console.log(outerVar);
        console.log(innerVar); 
    }
    
    innerFunction();
    
}   
outerFunction();

// Global vs Local
let globalVar = "I'm global!";
function checkScope() {
    let localVar = "I'm local!";
    console.log(globalVar);  
    console.log(localVar);  
}
checkScope();

console.log(globalVar); 

// part 4: Closures
function makeCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}
const counter = makeCounter();
console.log(counter()); // Output: 1
console.log(counter()); // Output: 2
console.log(counter()); // Output: 3


// closure with parameterized greeting
function createGreeting(greeting) {
    return function(name) {
        return greeting + ", " + name + "!";
    };
}   
const sayHello = createGreeting("Hello");
console.log(sayHello("Alice")); 
console.log(sayHello("Bob"));   

const sayHi = createGreeting("Hi");
console.log(sayHi("Charlie"));  
console.log(sayHi("Diana"));    
const sayWelcome = createGreeting("Welcome");
console.log(sayWelcome("Eve")); 


// Bonus Challenge:

// closure that tracks the number of times called
function createCallTracker() {
    let callCount = 0;
    return function() {
        callCount++;
        return callCount;
    };
}
const trackCalls = createCallTracker();
console.log(trackCalls()); // 1 
console.log(trackCalls()); // 2
console.log(trackCalls()); // 3
console.log(trackCalls()); // 4

// Closure that track score
function scoreTracker() {   
    let score = 0;
    return function() {
        score++;
        return score;
    };

const game = scoreTracker();
console.log(game()); // 1   
console.log(game()); // 2
console.log(game()); // 3
console.log(game()); // 4
}
