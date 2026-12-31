/* Event Handling in JS */

let btn1 = document.querySelector("#btn1");

btn1.onclick = () => {

    console.log("Clicked");
    let a = 25;
    a++;
    console.log(a);
};

let div = document.querySelector("div");

div.onmouseover = (e) => {
    console.log("mouseover");
    console.log(e);
    console.log(e.type);
    console.log(e.target);
    console.log(e.clientX,e.clientY);

};


let btn2 = document.querySelector("#btn2");
btn2.addEventListener("click", (e) => {
    console.log("Clicked ");
});

btn2.addEventListener("click", (e) => {
    console.log("Clicked - handler 2");
});

btn2.addEventListener("click", (e) => {
    console.log("Clicked - handler 4");
});

//  Here, we are declaring an arrow function separately and storing it inside a variable called handler3.
const handler3 = (e) => {
    console.log("Clicked - handler 3");
};
btn2.addEventListener("click", handler3);  // We then register this function as an event listener:

// Removing an Event Listener
btn2.removeEventListener("click", handler3);


/*
This removes handler3 from the button. But why can we do this with handler3 and not easily with our first three listeners?
Because we stored handler3 in a variable. The first three functions were anonymous functions passed directly into addEventListener().
We did not retain references to them.


Interview takeaway: addEventListener() allows multiple event listeners for the same
event on the same element, whereas assigning a new function to element.onclick
replaces the previously assigned onclick handler.
*/