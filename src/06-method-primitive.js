// object method
let john = {
  name: "John",
  sayHi: function () {
    console.log("Hi buddy!");
  },
};

john.sayHi(); // Hi buddy!

// primitive type method
let nickname = "kyra";
console.log(nickname.toUpperCase());

let n = 1.23456;

console.log(n.toFixed());

// menggunakan constructor string/number/boolean
console.log(typeof 0); // "number"
console.log(typeof new Number(0)); // "object"!

let zero = new Number(0);

if (zero) {
  // zero adalah truthy karena merupakan objek
  console.log("zero is truthy!?!");
}

// solusi
let num = Number("123");
console.log(typeof num);

// null dan undefined tidak punya method

// console.log(null.toFixed());
