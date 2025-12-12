// even or odd

function evenOdd (n) {
    if (n%2===0){
        console.log("Even")
    }
    else {
        console.log("Odd")
    }
}
evenOdd(4)

// reverse a string

function reverseString(str) {
   return str.split("").reverse().join("");
}
console.log(reverseString("hello")); 

// Largest number in a array

const numbers=[1,7,3,9,5]
let max=0;
for (let num of numbers){
    if (num>max){
        max=num;
    }
}
console.log(max);

// sum of all the elements in an array
const arr=[1,7,3,9,5];
let sum=0
for (let j =0;j < arr.length;j++){ 
    sum += arr[j]
}
console.log(sum)

// to print all the keys of a js
const student ={
    name:"Anu",
    age:21
};
const keys= Object.keys(student);
console.log(keys);