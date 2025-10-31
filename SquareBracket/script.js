const user = {
  name: "ayana",
  place: "Thrissur",
};

const properties = [
  {
    ppty: "email",
    value: "ayana@gmail.com",
  },
  {
    ppty: "password",
    value: "12345",
  },
];

function addProperty(key, value) {
  user[key] = value;
}

properties.forEach((item) => {
  addProperty(item.ppty, item.value);
});
