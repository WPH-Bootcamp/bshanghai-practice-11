// new
function User() {
  // this = {};  (secara implisit)

  // menambahkan properti ke this
  this.name = "kyra";
  this.isAdmin = false;

  // return this;  (secara implisit)
}

let user = {
  name: "kyra",
  isAdmin: false,
};

const user1 = new User("kyra");
console.log(user1);

// new function

let user2 = new (function () {
  this.name = "kyra";
  this.isAdmin = false;
})();

// constructor test

function InitiateUser() {
  console.log(new.target);
}

InitiateUser();
new InitiateUser();

function BigUser() {
  this.name = "John";

  return { name: "Godzilla" }; // <-- mengembalikan objek ini
}

console.log(new BigUser().name); // Godzilla, mendapatkan objek tersebut

function SmallUser() {
  this.name = "John";

  return; // <-- mengembalikan this
}

console.log(new SmallUser().name); // John

// menghilangkan tanda kurung

let user3 = new User();

// method dalam konstruktor

function UserMethod(name) {
  this.name = name;
  this.sayHi = function () {
    console.log(this.name);
  };
}

let newUser = new UserMethod("kyra");
newUser.sayHi();
