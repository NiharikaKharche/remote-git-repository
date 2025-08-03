const myObject ={
    "name":"Alice",
    "age":25,
    "isStudent":true,
    "hobbies":["reading","codding"],
    "address":{
        "city": "New York",
        "zipCode":"10001",
    }
}
console.log(`hobbie 1: ${myObject.hobbies[0]}`);
console.log(`hobbie 2: ${myObject.hobbies[1]}`);
console.log(`zipcode: ${myObject.address.zipCode}`);
console.log(`Name: ${myObject.name}`);

const arr = [];
for (let i = 1; i <= 100; i++) {
    arr.push(i);
}

const result = arr
    .map(x => x * 3)
    .filter(x => x % 5 === 0)
    .reduce((sum, x) => sum + x, 0);  

console.log(result);

 let a = [3, 4, -5, -6, 7];
let sum = 0;

for (let i = 0; i < a.length; i++) {
  if (a[i] > 0) {
    sum += a[i];
  }
}
console.log(`${sum}`);

const user = [
  { name: 'Alice', age: 25 },
  { name: 'bob', age: 30 },
  { name: 'Charlie', age: 25 }
];


const Age = user.map(item => item.age);


const totalAge = user.reduce((sum, item) => sum + item.age, 0);
const avg = totalAge / user.length;

console.log("Filtered Age 25 users:", Age);
console.log("Average Age:", avg);
