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


let a = [1,2,3,4,5];
let b = [6,7,8,"a"];
let c = ["b"];
let d = a.concat(b,c)
console.log(d);


let city2 = ["Delhi", "Mumbai", "India", "Kolkata"];
let val = city2.shift();
console.log(val);
console.log(city2);


let city3 = ["Delhi", "Mumbai", "India", "Assam"];
console.log(city3.slice(1,3));   // Basically includes 1 and 2. The last index is Non-Inclusive.


/**   Splice ( add, remove, replace)
     splice( startIdx, delCount, newEl)   **/
let x = [1,2,3,4,5,6,7,8];
console.log(x.splice(2,3,9));
console.log(x);

let y = [1,2,4,5,6,7,8];
y.splice(2,0,3);
console.log(y);

let z = [1,2,4];
z.splice(2,1);
console.log(z);


let companies = ["Bloomberg", "Microsoft", "Uber", "Netflix"];
companies.pop();       // Deletes from the end
companies.shift();     // Deletes from the front
console.log(companies);

// Remove Uber Add Ola
companies.splice(1,1,"Ola");
console.log(companies);

// Add Amazon at the end
companies.push("Amazon");           // Adds element towards the End
companies.unshift("Apple");  // Adds element towards the Start
console.log(companies);