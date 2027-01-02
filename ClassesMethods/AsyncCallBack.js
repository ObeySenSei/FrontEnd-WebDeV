function hello (){
    console.log("Hello!");
}

setTimeout(() => {
    console.log("Hello");
}, 1000);

// setTimeout(hello,2000);    // After how long should this statement be executed.

function sum(a,b){
    console.log(a + b);
}
function calculator (a,b,sumCallBack){
    sumCallBack (a,b);
}

calculator(1,2 ,sum);     // Passing the sum function as the Third Argument

const hello1 = () => {
    console.log("Hello1");
}

setTimeout(hello1,2000);

