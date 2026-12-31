console.log('Hello World!');


window.console.log('Hello World !');
console.log('Hello World !');

console.dir(window.document);
console.dir(window.document.body);

console.dir(document.body.childNodes[1]);

document.body.style.backgroundColor = 'red';

let heading  = document.getElementById("heading");
console.dir(heading);      // console.dir because we are accessing an Object


let paragraph = document.getElementsByClassName("para");
/* Because only a single ID exists for every Element but
A class can be associated with multiple elements.  */
console.dir(paragraph);


let button  = document.getElementById("btn");
console.dir(button);