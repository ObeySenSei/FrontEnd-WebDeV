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


let para2= document.getElementsByTagName("p");
/* Because only a single ID exists for every Element but
A class can be associated with multiple elements.  */
console.dir(para2);


let elements = document.querySelector("h1");  // be it .class, id , or tag, it will return the FIRST matching element
console.dir(elements);

let elements1 = document.querySelectorAll("p");
console.dir(elements1);    // It will return all matching elements in the form of a NodeList.


let elements3 = document.querySelector(".para");  // be it .class, id , or tag, it will return the FIRST matching element
console.dir(elements3);
