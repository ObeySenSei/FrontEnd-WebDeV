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

let nums = [1,2,3,4,5];

nums.forEach(num => {
    console.log(num*num);
});


// Map Method - Only difference is that it returns a new Array unlike for-each loop.

let nums1 = [72,64,56];
nums1.map((val) => {
    console.log(val);
})

let newArr = nums1.map((val) => {
    return val;
})
console.log(newArr);


// Filter Method - New array to filter out certain values

let arr2 = [1,2,3,4,5];

let newArr2 = arr2.filter((val) => {
    return val % 2 === 0;
});
console.log(newArr2);


// Reduce Array

let arr3 = [1,2,3,4,5];

const output = arr3.reduce((res,currentValue) => {
    return res + currentValue;
})
console.log(output);


let arr4 = [1,2,3,4,5];
const result1 = arr4.reduce((prev,currentValue1) => {
    if (prev > currentValue1) {
        return prev;
    } else {                          /** return  prev > current ? prev : current **/
        return currentValue1;
    }
});
console.log(`Largest element in the Array: ${result1}`);
