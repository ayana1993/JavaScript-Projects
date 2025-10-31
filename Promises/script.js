// const myPromise = new Promise((resolve, reject) => {
//   let success = false;
//   if (success) {
//     resolve("Successfully completed the task");
//   } else {
//     reject("Task failed");
//   }
// });
// myPromise
//   .then((message) => console.log(message))
//   .catch((error) => console.log(error));

//fetching data from an API
fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => console.log(data))
  .catch((error) => console.log("error", error));
