let div = document.querySelector("div");
console.log(div);

// Get attribute value
let id = div.getAttribute("id");
console.log(id);



let name = document.querySelector("p");
console.log(name.getAttribute("class"));

// Set attribute value
name.setAttribute("class", "newClass");

// Verify the updated attribute
console.log(name.getAttribute("class"));



let div1 = document.querySelector("div");
div1.style.backgroundColor = "green";
div1.style.backgroundColor = "purple";
// div1.style.visibility = "hidden";
div1.style. fontSize ="26px";
div1.innerText ="Hello!";