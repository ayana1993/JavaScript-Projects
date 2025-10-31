const foodArray = [
  { food: "Biriyani", type: "South-Indian" },
  { food: "Porotta", type: "South-Indian" },
  { food: "Fried-Rice", type: "Chineese" },

  { food: "Mandi", type: "Arabian" },
];
const typesArray = foodArray.map((item) => {
  return item.type;
});
const typeSet = new Set(typesArray);
const findTypeArray = [...typeSet];
console.log(findTypeArray);
