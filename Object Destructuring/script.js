const details = {
  first: "Ayana",
  last: "Anandan",
  place: "Thrissur",
  siblings: {
    sister: "Amitha",
  },
};

//object Destructuring
// const { last, first, siblings } = details;
// console.log(last);
// console.log(first);
// console.log(siblings);
//destructuring nested objects
const {
  siblings: { sister },
} = details;
console.log(sister);

//You can rename while destructuring:

const { first: firstName, last } = details;
console.log(firstName);
console.log(last);
