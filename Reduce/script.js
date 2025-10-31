// const marks = [21, 34, 45, 27, 49];
// const total = marks.reduce((acc, item) => {
//   return acc + item;
// }, 0);
// console.log(total);

const cart = [
  { name: "item-1", qty: 2, price: 250 },
  { name: "item-2", qty: 1, price: 300 },

  { name: "item-3", qty: 5, price: 50 },
];

const total = cart.reduce((acc, item) => {
  return acc + item.qty * item.price;
}, 0);
console.log(total);
