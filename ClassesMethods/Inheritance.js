class Parent {
    hello() {
        console.log("Hello");
    }
}
class Child extends Parent {

}

let obj = new Child();

class Person {
    constructor() {
        this.species = "homo sapiens";
    }
    eat(){
        console.log("Eat");
    }
    sleep() {
        console.log("Sleep");
    }
    work(){
        console.log("Do Nothing");  // When the parent as well as the child class contain the same function ,
    }                               // The function in the child class is always Executed.  This is also known as Method Overriding
}

class Engineer extends Person{
    work(){
        console.log("Build Systems");
    }
}

class Doctor extends Person{
    constructor (branch) {
        console.log("Enter Child Constructor");
        super();   // Invokes Parent Class Constructor in person.
        this.branch = branch;
    }
    work(){
        console.log("Treat Patients");
    }
}
let debObj = new Engineer();