function printStatements (){
    console.log("Hi");
    console.log("Alo loves Debanga");
}
printStatements();


let value = sum(3,4);
console.log(value);

function sum (x,y){
    let s = x + y;
    return s;
}


function sum1(a,b){
    return a + b;
}
function mul(a,b){
    return a * b;
}


const arrowSum = (c,d)=> {
    console.log(c*d);
};

const print = () =>{
    console.log("Hi");
}
let xx = print();


let str = "Debanga and Alo";
let result = findVowels(str);
console.log(result);

function findVowels (str){
    let count = 0;
    for(const char of str){
        if (char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
            count++;
        }
    }
    return count;
}


let arr = [1,2,3,4,5];

arr.forEach(function printValue(val){
    console.log(val);
});

arr.forEach((value) => {
    console.log(value)
});


// Higher Order Functions - That either takes another method as a parameter inside it
// or return another method as their Output.

let arr1 = ["Pune","Delhi","Mumbai"];
arr1.forEach((value, index) => {
    console.log(value,index);
})

