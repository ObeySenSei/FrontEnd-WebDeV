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