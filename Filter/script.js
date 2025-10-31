const products = [
  {
    name: "product1",
    price: 100,
  },
  {
    name: "product2",
    price: 200,
  },
  {
    name: "product3",
    price: 300,
  },
];
// const filteredProducts = products.filter((item) => item.price < 300);

const filteredProducts = products.find((item) => item.price < 300);
