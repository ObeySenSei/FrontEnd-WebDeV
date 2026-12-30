let a = 15;
let b = 5;
console.log("Value of a + b ", a + b);
console.log("Value of a - b ", a - b);
console.log("Value of a * b ", a * b);
console.log("Value of a / b ", a / b);

console.log("Value of a % b ", a % b);                        // 15 % 5
console.log("Value of a**b (a Exponentiation b) ", a ** b);   // 15 ^ 5

// Unary Operators (Pre and Post Decrement)

let age = 24;
if (age > 18) {
    console.log("You can Vote")
}

let result = age >=18 ? "You can Vote" : "You cannot Vote";
console.log(result)


let mode = "dark";
let color;

if (mode === "light") {
    color = "white";
} else {
    color = "black";
}

console.log(color);
