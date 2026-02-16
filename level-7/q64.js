// let arr = [1,2,3];
// console.log(arr);

// ---------------------------- 2nd method (using for loop) --------------------------

// let arr = [1,2,3,4,5];
// let res = [];

// for(let i=0;i<arr.length;i++){
//     res.push(arr[i])
// }
// console.log(res);

// ---------------------------- 3rd method (using map)--------------------------

// let arr = [1,2,3,4,5];
// let res = arr.map((data) => data);
// console.log(res);

// ---------------------------- 4th method (using spread) --------------------------

// let arr = [1,2,3,4,5];
// let res = [...arr];
// console.log(res);


// ---------------------------- 5th method (using new array) --------------------------

let arr = [1,2,3,4,5];
let res = new Array(...arr);
console.log(res);
