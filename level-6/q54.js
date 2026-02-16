// let arr = [3,2,7,9,-78];

// let min = arr[0];

// for(let i=0;i<arr.length;i++){
//     if(arr[i] < min){
//         min = arr[i];
//     }
// }
// console.log(min);



// ----------------------------------------- 2nd Method--------------------------------------

// let arr = [10,20,30,15];
// var min = Math.min(...arr);             // '...' we destructure the array 
// console.log(min);



// ----------------------------------------- 3rd Method--------------------------------------

let arr = [10, 20, 30, 15,-20];
arr.sort((a,b)=> a - b);           // 'a - b' will give sorted array in aescending

console.log(arr[0]); 