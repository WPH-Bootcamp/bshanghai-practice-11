let user = new Object();
user.name = "kyra";
user.age = 25;

console.log(user);

let user2 = {};
user2.name = "kyra";
user2.age = 25;

delete user2.age;

console.log(user2);

let user3 = {
  firstName: "henry",
  age: 27,
};

console.log(user3.firstName);

const obj1 = {
  "likes bird": true,
};

console.log(obj1["likes bird"]);

const prompt = require("prompt-sync")({ sigint: true });

let fruit = prompt("Which fruit do you like the most?");

let bag = {
  [fruit]: 5,
};

console.log(bag);

function makeUser(name, age) {
  return { name, age }; //make it short
}

let admin = makeUser("kyra", 25);
console.log(admin);

// batasan

const objExample = {
  for: 4,
  0: 2,
};

console.log(objExample["0"]);

// in operator

const student = {
  name: "wigy",
  class: "11 - shanghai",
};
console.log("name" in student);
console.log("batch" in student);

// for....in
for (let key in student) {
  console.log(key);
  console.log(student[key]);
}

let codes = {
  "+49": "Germany",
  "+41": "Switzerland",
  "+44": "Great Britain",
  "+1": "USA",
};

for (let code in codes) {
  console.log(code); // 1, 41, 44, 49
}
