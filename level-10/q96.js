// let obj = {math: 80, science: 90, english: 70};

// let value = Object.values(obj);
// let sum = 0;

// for(let i=0;i<value.length;i++){
//     sum = sum + value[i];
// }
// console.log("the sum of marks is :- " , sum);

// let average = sum / value.length;

// console.log("the average of marks is :- " , average);



// -------------------- or ---------------------------

let marks = {math: 80, science: 90, english: 70};

let count = 0;
let total = 0;

for(let mark in marks){
    total = total + marks[mark];
    count++;
}
console.log(total/count);