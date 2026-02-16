// let arr = [1,2,2,2,3];
// let value = 2;
// let count = 0;

// for(let i=0;i<arr.length;i++){
//     if(arr[i] == value){
//         count++;
//     }
// }
// console.log(count);


// ---------------------- 2nd method -------------------------

// let arr = [1,2,2,2,3,4,5];
// let value = 2;
// let count = 0;

// let obj = {};
// obj[value] = 0;

// for(let i=0;i<arr.length;i++){
//     if(arr[i] === value){
//         count++;
//     }
// }
// console.log(count);


// ----------------- or ------------------

let arr = [1,2,2,2,3,4,5];
let value = 2;
let obj = {};

for(let i=0;i<arr.length;i++){
    if(obj[arr[i]] != undefined){
        obj[arr[i]]++;
    }
    else{
        obj[arr[i]] = 1;
    }
}
console.log(obj[value]);

