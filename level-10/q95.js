// let obj = {
//     apple : 50 , banana : 20 , mango : 30
// };

// // let obj = {pen: 10, pencil: 5};

// let value = Object.values(obj);
// let sum = 0;

// for(let i=0;i<value.length;i++){
//     sum = sum + value[i];
// }
// console.log(sum);


// --------------------- or -------------------

let obj = {
    apple : 50 , banana : 20 , mango : 30
};

let sum = 0;

for(let value in obj){
    sum = sum + obj[value];
}
console.log(sum);