// 1- Create a function that accepts a variable and returns its type*********************

function getType(value) {
  return typeof value; 

}
// console.log(getType(5));   

// 2- Create functions for addition, subtraction, multiplication, and division*******************

function add(num1, num2) {
    return num1 + num2;
}

function sub(num1, num2) {
    return num1 - num2;
}

function multi(num1, num2) {
    return num1 * num2;

}

function divs(num1, num2) {
    return num1 / num2; 
  
}


// console.log(add(5, 2));   
// console.log(multi(5, 2)); 

// 3- Create a function that checks if a value is ////////////////////////////////////////
// function isItNaN(value) {
//     return  Number.isNaN(value);
// }

// console.log(isItNaN(5)); 
// console.log(isItNaN(5 - 'ahmed'));
// console.log(isItNaN(NaN));

// 4- Create a function that returns true if a number is even and falseif odd////////////////////////////////
function isEven(value) {
  return value % 2 === 0;
}

// console.log(isEven(4));
// console.log(isEven(7));

// 5- Create a function to concatenate two strings with a space inbetween//////////////////////////////////////
function conc(x, y) {
  return x + ' ' + y;
}

// console.log(conc("Ali", "Sara"));
// console.log(conc(5, "Sara"));
// console.log(conc(10, 20));



// 6- Create a function that takes a string and returns its uppercaseversion//////////////////////////////////////


function upper(str) {
  return str.toUpperCase();
}

// console.log(upper("amany")); 


// 7- Create a function that takes a string and an index then returnsthe character at a given index in the string//
function the_char(str, x) {
  return str.charAt(x);
}

// console.log(the_char("amany", 1)); 
// console.log(the_char("amany", 0)); 

// 8- Create a functions greet() that takes a name of a person and thenreturns “Hello , name”////////////////

function greet(name) {
    return `Hello, ${name}`;
}

// console.log(greet("amany"));

// 9- Create a function that checks if a value is null or undefined//////////////////////////////////

function isNullOrUndefined(value) {
    return value === null || value === undefined;
}

// console.log(isNullOrUndefined(null));
// console.log(isNullOrUndefined(undefined));
// console.log(isNullOrUndefined(10));
// console.log(isNullOrUndefined("Hello"));


// 10- Create a function that generates a random number between twovalues////////////////////
function randomBetween(min, max) {
    return Math.random() * (max - min) + min;
}

// console.log(randomBetween(10, 20));
// console.log(randomBetween(100, 200));

// 11- Create a function that takes a number , checks its value andreturn “Positive” or “Negative” or “Zero

function checkNumber(num) {
    if (num > 0) {
        return "Positive";
    } else if (num < 0) {
        return "Negative";
    } else {
        return "Zero";
    }
}

// console.log(checkNumber(10));
// console.log(checkNumber(-5));
// console.log(checkNumber(0));

// 12- Create a function that safely evaluates a mathematical expressionand handles errors gracefully.

function safeEvaluate(expression) {
	try {
		return eval(expression);
	} catch (error) {
		return "Invalid expression";
	}
}
// console.log(safeEvaluate("3 + 4 * 2")); // 11
// console.log(safeEvaluate("3 + 4 *")); // Invalid expression