const fruits = ["Apple", "Orange", "Mango"];
//usual way to access elements
// console.log(fruits[0]);
//Using destructuring
// const [fruit1, fruit2, fruit3] = fruits;
// console.log(fruit1);
// console.log(fruit2);
// console.log(fruit3);
//More values in the destruturing
// const [fruit1, fruit2, fruit3, fruit4] = fruits;
// console.log(fruit4);

//to skip a value
// const [fruit1, , fruit2] = fruits;
// console.log(fruit1);
// console.log(fruit2);

//if array has fewer elements

const colors = ["red"];

const [primary, secondary = "blue"] = colors;

console.log(primary);
console.log(secondary);
