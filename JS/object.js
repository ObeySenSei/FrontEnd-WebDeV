
const student = {                    // Student is our Object. This is how an object is created.

    name : "Alo Tage",
    age : 28,
    cgpa : 8.0,
    isPass  : true,

};

console.log(student.name);
console.log(student.age);

student["age"] = student["age"] + 1;
console.log(student["age"]);


student["name"] = "Debanga Hazarika";
console.log(student["name"]);

/** Constant variables cannot be changed but the keys inside constant objects can be changed **/

const product = {
    name : "Ball Pen",
    rating : 4.5,
    offer : 5,
    price : 270,
};

let a = "abcd";
let b = 123;               //  Concatenation
console.log(a+b);