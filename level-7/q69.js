// let arr = [100,5,8,20];
// let max = arr[0];
// let secondmax = -Infinity;

// for(let i=0;i<arr.length;i++){
//     if(arr[i] > max){
//         max = arr[i];
//     }
// }
// for(let j=0;j<arr.length;j++){
//     if(arr[j] != max && arr[j] > secondmax){
//         secondmax = arr[j];
//     }
// }

// console.log("second largest :- " + secondmax);



// -------------------- 2nd method--------------------

// let arr = [10,20,30,40];
// let max = arr[0];
// let secondMax = 0;

// for(let i=0;i<arr.length;i++){
//     if(arr[i] > max){
//         secondMax = max;
//         max = arr[i];
//     }
// }
// console.log(secondMax);



// ------------------ or-------------------

// let arr = [20, 30, 3, 4, 5];
// let max = -Infinity;
// let smax = -Infinity;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > max) {
//         smax = max;
//         max = arr[i];
//     }
//     else if (arr[i] > smax && arr[i] < max) {
//         smax = arr[i];
//     }
// }
// console.log(smax);