/*const cowsay = require("cowsay");

console.log(cowsay.say({
    text : "I'm a moooodule",
    e : "Oo",
    T : "U "
}));
const currentDate = new Date();
console.log(currentDate);
console.log('today is' + currentDate);
console.log(`today is: ${currentDate}`);
function greet(name, age){
    let msg =`hello, ${name}! you are ${age} years old :)`;
    return msg;
}
 const greeting = greet("Niharika","20");
 console.log(greeting);
 let count =0;
 while(count<3)
 {
     console.log("count will increment");
    count++;
 }
 console.log("loop has exited ");

 const fruits = ["apple", "banana", "cherry"];
 for (let i=0; i<fruits.length; i++)
 {
    const fruit= fruits[i];
    console.log(`fruit at index ${i} is: ${fruit}`);
 }

 let temp=25;
 if(temp>30)
 {
    console.log("It's a hot day");
 }
 else if (temp>20){
                     console.log("it is a pleasant day");
                }else{
                    console.log("it is a bit chilly");
                }

function calculateArea(length, width=length){
    return length*width;
}
 
const recArea= calculateArea(10,5);
console.log(`area of rectangle is ${recArea}`);

const sqrArea= calculateArea(8);
console.log(`area of square is ${sqrArea}`);

const mult= (x,y) => x*y;
console.log(`the product is ${mult(5,6)}`);

//practical 1
let sum=0;
for(i=0; i<1000;i++)
    {
      if(i%3==0 || i%5==0)
        {
            sum=sum+i;
        }
    }
console.log(`sum of all numbers below 1000 is ${sum}`);

//practical 2

let a=1;
let b=1;
let c=0;
let fsum=0;
console.log(`${a}`);
console.log(`${b}`);
while(c<4000000)
{
    c=a+b;
    a=b;
    b=c;
  console.log(`fibo series: ${c}`)  ;

if (c%2==0 )
{
    fsum=fsum+c;
}
}
console.log(` the fib even sum is ${fsum}`);

//practical 3 :(
let p = 13195;
let largestPrime = 0;

function isPrime(n) 
{
    for (let j = 2; j <= n/2; j++)
         {
            if (n % j == 0) 
                return false;
         }
    return true;
}

for (let i = 2; i <= p / 2; i++) {
    if (p % i == 0 && isPrime(i))
    {
        largestPrime = i;
    }
}

console.log(`Largest prime factor: ${largestPrime}`);
//practical 4
const s = 100;

function factorialDigitSum(num) {
    let fact = 1;
    for (let i = 1; i <= num; i++) {
        fact *= i;
    }

    let sum = 0;
    while (fact > 0) {
        sum += fact % 10;     
        fact = Math.floor(fact / 10);
    }

    console.log(sum);
}

factorialDigitSum(s);  */

//string to number array
const str = [ '2', '5', '6' ];
const arr = str.join('');
console.log(arr);
const st = "Hello";
const ar = st.split('');
console.log(ar);