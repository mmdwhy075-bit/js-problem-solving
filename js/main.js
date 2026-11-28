/*var name = prompt("Enter your name:");
var age = Number(prompt("Enter your age:"));

var birthYear = 2026 - age;

console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);*/










/*var egp = Number(prompt("Enter amount in EGP:"));

var usdRate = 47.22;
var eurRate = 54.35;
var gbpRate = 61.95;

var usd = egp / usdRate;
var eur = egp / eurRate;
var gbp = egp / gbpRate;

console.log(egp + " EGP = " + usd.toFixed(2) + " USD, " + eur.toFixed(2) + " EUR, " + gbp.toFixed(2) + " GBP");*/










/*var num = Number(prompt("Enter a number:"));

if (num % 2 === 0) {
    console.log(num + " is an even number");
} else {
    console.log(num + " is an odd number");
}*/











/*var hour = 14;

if (hour >= 0 && hour <= 11) {
    console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
    console.log("Good afternoon!");
} else if (hour >= 18 && hour <= 23) {
    console.log("Good evening!");
} else {
    console.log("Invalid hour");
}*/








/*var score1 = Number(prompt("Enter first score:"));
var score2 = Number(prompt("Enter second score:"));
var score3 = Number(prompt("Enter third score:"));

var average = (score1 + score2 + score3) / 3;

if (average >= 50) {
    console.log("Average: " + average.toFixed(2) + ", Status: Pass");
} else {
    console.log("Average: " + average.toFixed(2) + ", Status: Fail");
}*/









/*var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");

switch (operator) {
    case "+":
        console.log(num1 + " + " + num2 + " = " + (num1 + num2));
        break;

    case "-":
        console.log(num1 + " - " + num2 + " = " + (num1 - num2));
        break;

    case "*":
        console.log(num1 + " * " + num2 + " = " + (num1 * num2));
        break;

    case "/":
        console.log(num1 + " / " + num2 + " = " + (num1 / num2));
        break;

    default:
        console.log("Invalid operator");
}*/







/*var num = Number(prompt("Enter a number:"));

for (var i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}*/







/*for (var i = 2; i <= 10; i += 2) {
    console.log(i);
}*/









/*var factorial = 1;

for (var i = 1; i <= 5; i++) {
    factorial = factorial * i;
}

console.log(factorial);*/







/*var n = 1;

while (n * n <= 50) {
    n++;
}

console.log(n);*/









/*var num1 = Number(prompt("Enter first number:"));
var num2 = Number(prompt("Enter second number:"));

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2);*/










/*var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have a ticket? (yes/no)");

var access = age >= 16 || hasTicket === "yes";

console.log("Access granted: " + access);*/









/*var a = Number(prompt("Enter first number:"));
var b = Number(prompt("Enter second number:"));
var c = Number(prompt("Enter third number:"));

var largest;

if (a >= b && a >= c) {
    largest = a;
} else if (b >= a && b >= c) {
    largest = b;
} else {
    largest = c;
}

console.log("Largest number is: " + largest);*/



















/*var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));

var regular;
var overtime;
var total;

if (hours > 40) {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
} else {
    regular = hours * rate;
    overtime = 0;
}

total = regular + overtime;

console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);*/




















/*var weight = Number(prompt("Enter your weight in kg:"));
var height = Number(prompt("Enter your height in meters:"));

var bmi = weight / (height * height);

var category;

if (bmi < 18.5) {
    category = "Underweight";
} else if (bmi < 25) {
    category = "Normal weight";
} else if (bmi < 30) {
    category = "Overweight";
} else {
    category = "Obese";
}

console.log("BMI: " + bmi.toFixed(2) + " - " + category);*/

























/*var amount = Number(prompt("Enter purchase amount:"));

var tax = amount * 0.10;
var discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

var finalPrice = amount + tax - discount;

console.log("Subtotal: $" + amount);
console.log("Tax: $" + tax);
console.log("Discount: $" + discount);
console.log("Final: $" + finalPrice);*/


















/*var operation = Number(prompt("Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"));
var amount = Number(prompt("Enter amount:"));
var currentBalance = 500;

switch (operation) {
    case 1:
        console.log("Your balance is $" + currentBalance);
        break;

    case 2:
        if (amount <= currentBalance) {
            currentBalance = currentBalance - amount;
            console.log("Withdraw $" + amount + ". New balance: $" + currentBalance);
        } else {
            console.log("Insufficient balance");
        }
        break;

    case 3:
        currentBalance = currentBalance + amount;
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
        break;

    default:
        console.log("Invalid operation");
}*/









/*for (var i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } else if (i % 3 === 0) {
        console.log("Fizz");
    } else if (i % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(i);
    }

}*/









/*var rows = Number(prompt("Enter number of rows:"));

for (var i = 1; i <= rows; i++) {

    var stars = "";

    for (var j = 1; j <= i; j++) {
        stars += "*";
    }

    console.log(stars);
}*/















/*var num = Number(prompt("Enter a number:"));

var sum = 0;

for (; num > 0; num = Math.floor(num / 10)) {

    var digit = num % 10;

    sum = sum + digit;
}

console.log("Sum of digits: " + sum);*/