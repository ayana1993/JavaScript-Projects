// var randomNumber1 = Math.ceil(Math.random() * 6);
// console.log(randomNumber1);
// var img = document.querySelector(".img1");
// if (randomNumber1 === 1) img.setAttribute("src", "./images/dice1.png");
// else if (randomNumber1 === 2) img.setAttribute("src", "./images/dice2.png");
// else if (randomNumber1 === 3) img.setAttribute("src", "./images/dice3.png");
// else if (randomNumber1 === 4) img.setAttribute("src", "./images/dice4.png");
// else if (randomNumber1 === 5) img.setAttribute("src", "./images/dice5.png");
// else img.setAttribute("src", "./images/dice6.png");

// var randomNumber2 = Math.ceil(Math.random() * 6);
// console.log(randomNumber1);
// var img2 = document.querySelector(".img2");
// if (randomNumber2 === 1) img2.setAttribute("src", "./images/dice1.png");
// else if (randomNumber2 === 2) img2.setAttribute("src", "./images/dice2.png");
// else if (randomNumber2 === 3) img2.setAttribute("src", "./images/dice3.png");
// else if (randomNumber2 === 4) img2.setAttribute("src", "./images/dice4.png");
// else if (randomNumber2 === 5) img2.setAttribute("src", "./images/dice5.png");
// else img2.setAttribute("src", "./images/dice6.png");

// var head = document.querySelector("h1");
// if (randomNumber1 > randomNumber2) {
//   head.textContent = "Player1 wins";
// } else if (randomNumber1 === randomNumber2) {
//   head.textContent = "Draw";
// } else {
//   head.textContent = "Player2 wins";
// }

var randomNumber1 = Math.ceil(Math.random() * 6);
var randomNumber2 = Math.ceil(Math.random() * 6);

var image1 = "./images/dice" + randomNumber1 + ".png";
var image2 = "./images/dice" + randomNumber2 + ".png";

document.querySelector(".img1").setAttribute("src", image1);
document.querySelector(".img2").setAttribute("src", image2);

var head = document.querySelector("h1");
if (randomNumber1 > randomNumber2) {
  head.textContent = "Player1 wins";
} else if (randomNumber1 === randomNumber2) {
  head.textContent = "Draw";
} else {
  head.textContent = "Player2 wins";
}
