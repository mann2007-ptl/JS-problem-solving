// let arr = [1,2,3,4,5];
// let evenArr = [];
// let oddArr = [];

// for(let i=0;i<arr.length;i++){
//     if(arr[i] %2 == 0){
//         evenArr.push(arr[i]);
//     }
//     else{
//         oddArr.push(arr[i]);
//     }
// }
// console.log("the even number array is :- " , evenArr);
// console.log("the odd number array is :- " , oddArr);


// --------------------- using filter method -----------------------------

let arr = [1, 2, 3, 4, 5];

let evenArr = arr.filter((data) => data % 2 == 0);
let oddArr = arr.filter((data) => data % 2 != 0);

console.log("the even array is :- ", evenArr);
console.log("the odd array is :- ", oddArr);