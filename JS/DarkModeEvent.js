let modeBtn = document.querySelector(".mode");
let currMode = "light";

modeBtn.addEventListener("click",() => {
    if(currMode === "light"){
        currMode = "dark";
        document.querySelector("body").style.backgroundColor = "Black";
    } else {
        currMode = "light";
        document.querySelector("body").style.backgroundColor = "White";
    }
    console.log(currMode);

});