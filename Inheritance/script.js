class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }
  eat = function () {
    console.log("Eating");
  };
}

class Rabbit extends Animal {
  constructor(name, age, speed) {
    super(name, age); //to access parent class constructor
    this.speed = speed;
  }
  jump = function () {
    console.log("Jumping");
    console.log(`speed ${this.speed}`);
  };

  //polymorphism
  eat = function () {
    console.log("Eating Carrots");
  };
}

class Cow extends Animal {
  milk = function () {
    console.log("Gives Us Milk");
  };
}
const rabbit1 = new Rabbit("Mittu", 2, 8);

rabbit1.eat();
const cow1 = new Cow("Ammini", 4);
//cow1.milk();
//cow1.eat();
//cow1.jump();
