
let fruits = ["pomme", "banane", "orange", "kiwi", "mangue"];
    let temp = fruits[0];
fruits[0] = fruits[3];
fruits[3] = temp;
//
for(let fruit of fruits) {
    console.log(fruit);
}
//
for(let fruit in fruits) {
    console.log(fruits[fruit]); 
}