const myArray = [
  {
    name: "Shafi",
    place: "Kollam",
  },
  {
    name: "Ayana",
    place: "Chavakkad",
  },
  {
    name: "Afra",
    place: "Moonnupeedika",
  },
];
// const namesArray=myArray.map((item)=>{
//   return item.name;
// });

// //Alternate Method
// const namesArray = myArray.map((item) => item.name);
// console.log(namesArray);

// const namesArray = myArray.map(
//   (item) =>
//     (student = [
//       {
//         name: item.name,
//         course: "MERN",
//       },
//     ])
// );
// console.log(namesArray);

const namesArray = myArray.map((item) => ({
  name: item.name,
  course: "MERN",
}));

console.log(namesArray);
