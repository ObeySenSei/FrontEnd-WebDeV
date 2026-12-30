let marks = [97,64,32,49,99,96,86];

const toppers = marks.filter((val) => {
    return val > 90;
});
console.log(`Values greater than 90 are : ${toppers}`);    // This is String interpolation


let n = prompt("Enter a number: ");
let arr = [];

for (let i = 1; i <= n; i++) {
    arr[i-1] = i;
}
console.log(arr);


// Reduce Method
let sum = arr.reduce((prev, current) =>{
    return prev + current;
})
console.log(`Sum of the numbers upto n : ${sum} `);


// Reduce Method
let factorial = arr.reduce((prev, current) =>{
    return prev * current;
})
console.log(`Factorial of the Numbers upto n : ${factorial}`);
