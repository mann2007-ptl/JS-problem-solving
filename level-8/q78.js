// let arr = [-5, -1, 3, 7, -2];
// var maxPositive = null;
// var minNegative = null;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > 0) {
//         if (arr[i] > maxPositive) {
//             maxPositive = arr[i];
//         }
//     }

//     if (arr[i] < 0) {
//         if (arr[i] < minNegative) {
//             minNegative = arr[i];
//         }
//     }
// }
// console.log("the largest positive number :- " , maxPositive);
// console.log("the smallest negative number :- " , minNegative);




// ----------- or ----------------

let arr = [-5, -1, 3, 7, -2];
let max = 0;
let min = 0;

for(let i=0;i<arr.length;i++){
    if(arr[i] > max){
        max = arr[i];
    }
    if(arr[i] < min){
        min = arr[i];
    }
}

console.log(max>0 ? max:null);
console.log(min<0 ? min:null);
 


// -------------------- using math.max() & math.min() -------------------------------------------

// let arr = [-5, -1, 3, 7, -2];

// let max = Math.max(...arr);
// let min = Math.min(...arr);

// console.log(max>0 ? max:null);
// console.log(min<0 ? min:null);
 