console.dir(document.body.firstChild);

document.querySelector("div");

let div = document.querySelector("div");
console.dir(div);

/* div.innerText  - only display text - pure textual content

then type    div.innerHTML - displays HTML content along with Text      on browser console

heading.innerText        ''       (Once we reduced the visibility to hidden)
heading.textContent ' Dom Demo '  (displays the hidden text)
 */


let h2 = document.querySelector("h2");   // Selected via TAG
console.dir(h2.innerText);

h2.innerText = h2.innerText + " from Apna College Students !"    // Appends the string to the content of H2


let divs = document.querySelectorAll(".box");
console.log(divs);
console.log(divs[1]);
// To change the inner text of individual divs

let idx = 1;
for (div of divs) {
    div.innerText = `New Unique Valeur ${idx}`;
    idx++;
}


divs[0].innerText = "I love Alo";
divs[1].innerText = "Alo Loves Me";
divs[2].innerText = "We bring out the best in one another";

