let array = new Array();
let array2 = [];
// nama array => bentuk jamak (naming convention nya)
let fruits = ["apple", "banana", "orange"];
// index array start from 0

console.log(fruits[0]);
console.log(fruits[1]);
console.log(fruits[2]);
// maximum index dari fruits adalah total length - 1
console.log(fruits[3]); //aray is out of bound

fruits[1] = "pear";

console.log(fruits);
fruits[3] = "mango";
console.log(fruits);

// berapa length array?
console.log(fruits.length);
console.log(fruits[fruits.length - 1]);

// bisa simpan tipe data apapun
const randomArr = ["string", 1, true, { name: "kyra" }];

// cara lain untuk mendapatkan elemen terakhir
console.log(randomArr.at(-1));

// method di array
// push = menambah elemen di akhir, pop = menghapus elemen di akhir,
// shift = menghapus elemen di awal array, unshift = menambah elemen di awal

let fruits2 = ["apple", "banana", "orange"];
console.log(fruits2.pop());
console.log(fruits2);
console.log(fruits2.pop());
console.log(fruits2);
fruits2.push("mango");
console.log(fruits2);
console.log(fruits2.shift());
console.log(fruits2);
fruits2.unshift("kiwi");
console.log(fruits2);

// loop
// for loop
for (let i = 0; i < fruits2.length; i++) {
  console.log(fruits2[i]);
}

// for of
for (let fruit of fruits2) {
  console.log(fruit);
}

let arr = [1, 2, 3, 4, 5];
console.log(arr);
arr.length = 2;
console.log(arr);

// advance data type in array
// array of object

const students = [
  {
    name: "kyra",
    age: 25,
  },
  {
    name: "zakki",
    age: 25,
  },
  {
    name: "henry",
    age: 25,
  },
];
