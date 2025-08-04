// method
let user = {
  name: "kyra",
  age: 25,
  sayHi: () => {
    console.log("Hi!!");
  },
};
user.sayHi();

// object oriented programming
// method shorthand
const user2 = {
  sayHi() {
    console.log("Hi!!");
  },
  name: "kyra",
};
user2.sayHi();

// this keyword
const user3 = {
  name: "kyra",
  sayHi() {
    console.log(`Hi ${this.name}`);
  },
};
user3.sayHi();

// this tidak terikat

let admin = { name: "john" };
let system = { name: "jane" };

function sayHi() {
  console.log(`Hi ${this.name}`);
}
admin.fn = sayHi;
admin.fn();

function sayHiAdmin() {
  console.log(this);
}

sayHiAdmin();

// arrow func tidak punya keyword this

let user5 = {
  name: "kyra",
  sayHi() {
    let arrow = () => {
      console.log(this.name);
    };
    arrow();
  },
};
user5.sayHi();
