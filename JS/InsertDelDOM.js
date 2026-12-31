let target = document.querySelector("#target");

document.querySelector("#append").addEventListener("click", (e) => {

    let el = document.createElement("div");  // At this point, the div exists in memory, but it has not been inserted into the DOM.
    el.innerText = "Appended Element";  //  We assign text content to our newly created div.
    el.classList.add("new-element");    //  The element has been created in JavaScript, but it has not yet been inserted into the HTML document (DOM).
    target.append(el);                  //  We are telling JavaScript: Take the newly created element (el) and insert it immediately AFTER the target element (target) in the DOM.

});
document.querySelector("#prepend").addEventListener("click", (e) => {

    let el = document.createElement("div");
    el.innerText = "Prepending Element";
    el.classList.add("new-element");
    target.prepend(el);
});

document.querySelector("#after").addEventListener("click",() =>{

    let el = document.createElement("div");
    el.innerText = "Element after Target";
    el.classList.add("new-element");
    target.after(el);

});

document.querySelector("#before").addEventListener("click",() =>{

    let el = document.createElement("div");
    el.innerText = "Element before Target";
    el.classList.add("new-element");
    target.before(el);
});

document.querySelector("#remove").addEventListener("click",() =>{

    target.remove();
});


/**

 Notice that the newly created div is inserted as a sibling of the h2, not as its child.
 3. The complete execution flow
 1. Select the target element

 target stores a reference to the existing HTML element.
 2. Create a new element

 document.createElement("div") creates a new div.
 3. Add content and styling

 innerText adds text, while classList.add() assigns a CSS class.
 4. Insert the element into the DOM



 target.after(el) inserts the newly created div immediately after the target element.

 There are two things happening here:
 - document.querySelector("#after") selects the HTML element with the ID after (our button).
 - .addEventListener("click", ...) attaches a click event listener to that button.
 The arrow function () => {} contains the instructions that JavaScript should execute whenever the button is clicked.

 In simple terms: We are telling JavaScript to execute a particular set of instructions whenever the user clicks the After button.




 let el= document.createElement("div");
 - document.createElement("div") creates a new HTML div element.
 - We store the reference to this newly created element inside the variable el.


 Overall execution flow
 1. User clicks the After button. Event triggered
 2. JavaScript creates a new div.
 document.createElement("div")

 3. Text is added to the div.
 el.innerText = "..."

 4. A CSS class is assigned.
 el.classList.add("new-element")

 5. The new div is inserted into the DOM.
 target.after(el)


 "I first select the button using querySelector() and attach a click event listener to it.
 Whenever the button is clicked, an arrow function executes. Inside that function,
 I dynamically create a new div element using document.createElement().
 I then assign some text to it using innerText and add a CSS class using classList.add()
 for styling.
 Finally, I use the after() method on the target element to insert this newly created div
 immediately after it in the DOM."


 The bigger concept you're learning here: DOM manipulation allows us to dynamically create,
 modify, insert and remove HTML elements using JavaScript without manually changing the
 HTML file.


 */