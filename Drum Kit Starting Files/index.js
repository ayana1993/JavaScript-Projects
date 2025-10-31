// document.querySelector(".w").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".a").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".s").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".d").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".j").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".k").addEventListener("click", function () {
//   alert("I'm clicked");
// });

// document.querySelector(".l").addEventListener("click", function () {
//   alert("I'm clicked");
// });

//alternate method
var buttons = document.querySelectorAll(".drum");
for (var i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", function () {
    playSound(this.innerHTML);
    playAnimation(this.innerHTML);
  });
}

document.addEventListener("keydown", function (event) {
  playSound(event.key);
  playAnimation(event.key);
});

function playSound(keyItem) {
  if (keyItem === "w") {
    var sound = new Audio("./sounds/crash.mp3");
  } else if (keyItem === "a") {
    var sound = new Audio("./sounds/kick-bass.mp3");
  } else if (keyItem === "s") {
    var sound = new Audio("./sounds/snare.mp3");
  } else if (keyItem === "d") {
    var sound = new Audio("./sounds/tom-1.mp3");
  } else if (keyItem === "j") {
    var sound = new Audio("./sounds/tom-2.mp3");
  } else if (keyItem === "k") {
    var sound = new Audio("./sounds/tom-3.mp3");
  } else if (keyItem === "l") {
    var sound = new Audio("./sounds/tom-4.mp3");
  }
  sound.play();
}

function playAnimation(className) {
  document.getElementsByClassName(className)[0].classList.add("pressed");
  setTimeout(function () {
    document.getElementsByClassName(className)[0].classList.remove("pressed");
  }, 200);
}
