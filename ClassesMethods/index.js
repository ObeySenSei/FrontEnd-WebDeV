const student = {

    fullName: 'Debanga',
    marks: 91.6,
    printMarks: function () {
        console.log("Marks: " + this.marks);
    },
};

let arr = ["apple","mango","banana"];
arr.push("litchi");


const employee = {
    calTax() {
        console.log("Function Called - calTax");
    }
}

const debo = {
    salary: 50000,
    calTax() {
        console.log("Tax rate is 20%");
    }
}

debo.__proto__ = employee;    // used to set a Prototype

class Toyota {
    constructor(brand) {   // Everytime a new object is created the Constructor will be invoked first.
        console.log("Student constructor");
        this.brand = brand;
    }
    start() {
        console.log("start");
    }
    stop() {
        console.log("stop");
    }
}

// Creating an object of Toyota class
let fortuner = new Toyota("Hello");
console.log(fortuner);

console.log(fortuner);
fortuner.start();
fortuner.stop();

let lexus = new Toyota();

lexus.brand = "lexus";