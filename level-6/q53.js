// let arr = [-5,-2,-10];

// let max = arr[0];

// for(let i=0;i<arr.length;i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// console.log(max);


// ----------------------------------------- 2nd Method--------------------------------------

// let arr = [10,20,30,15];
// var max = Math.max(...arr);              // '...' we destructure the array 
// console.log(max);



// ----------------------------------------- 3rd Method--------------------------------------

let arr = [10, 20, 30, 15];
arr.sort((a, b) => b - a);        // 'a - b' will give sorted array in descending

console.log(arr[0]); 