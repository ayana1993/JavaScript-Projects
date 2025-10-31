//Object
const person = {
  name: "Joe",
  age: 20,
  place: "UK",
  Phone: 789878787,
};
// const { name, age, ...rest } = person;
// console.log(rest);

//Array
const fruits = ["Apple", "Orange", "Banana"];
// const [fruit1, ...basket] = fruits;
// console.log(basket);

//Functions
// function avg(name, ...mark) {
//   console.log(mark);
// }

//Spread Operator

//with arrays
const name1 = "Ayana";
console.log(...name1);

const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];

const merged = [...arr1, ...arr2];
console.log(merged);

const person2 = {
  address: "UK",
  Phone: 46536654,
};
const details = {
  name: "John",
  age: 21,
  ...person2,
};
console.log(details);
