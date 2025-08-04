// variable
let message = "hello";
let phrase = message;

let user = { name: "kyra" };
let admin = user; //reference

console.log(admin.name);

admin.name = "zakki";
console.log(user.name);
// admin == user

// perbandingan berdasar reference
let a = {};
let b = a;

console.log(a == b);
console.log(a === b);

const c = {};
const d = {};

console.log(c == d);
console.log(c === d);

const obj1 = {
  name: "kyra",
};

obj1.name = "saga";
console.log(obj1.name);

// clone

let user2 = {
  name: "kyra",
  age: 25,
};

let cloneUser = {};

for (let key in user2) {
  cloneUser[key] = user2[key];
}

console.log(cloneUser);

cloneUser.age = 30;
console.log(user2.age);
// merge with object assign

const user3 = {
  name: "david",
  class: "11 - shanghai",
};

const permission = { canEdit: true };

Object.assign(user3, permission);
console.log(user3);
// clone with object assign

const user4 = {
  name: "david",
  class: "11 - shanghai",
};

const cloneUser4 = Object.assign({}, user4);

// nested cloning

let adminKyra = {
  name: "kyra",
  age: 25,
  permissions: {
    canEdit: true,
    canVIew: true,
  },
};

let cloneAdminKyra = structuredClone(adminKyra);
cloneAdminKyra.name = "rizky";
console.log(adminKyra);
console.log(cloneAdminKyra);
