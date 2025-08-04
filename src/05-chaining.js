// optioinal chaining
//  ?.

const user = {
  name: "kyra",
  age: 25,
};

console.log(user?.class);
// ada -> tampilin
// ga ada -> kasih undefined tanpa buat app nya crashed

console.log(user?.["has class"]);
