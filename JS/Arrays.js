let marks = [1,2,3,4,5];
console.log(marks);

let heroes = ["ironman", "thor", "captain America" , "hawkeye", "BlackWidow",9];
console.log(heroes);

for (let i = 0; i < heroes.length; i++) {
    console.log(heroes[i]);
}

let city = ["Delhi", "Mumbai", "India"];
for(let c of city){
    console.log(c);
}


let marks1 = [11,22,33,44,55];
let sum = 0;

for (let marks of marks1){
    sum = sum + marks;
}
let average = sum / marks1.length;

console.log("The average of all the marks: " + average);


let item = [240,645,300,900,50];

for (let i = 0; i < item.length; i++) {
    let offer = item[i] / 10;
    item[i] = item[i] - offer;
}
console.log(item);


let foodItems = ["a", "b", "c"];
foodItems.push("d");
foodItems.push("e");
console.log(foodItems);
foodItems.pop();
console.log(foodItems);

console.log(foodItems.toString());
