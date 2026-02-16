// let arr1 = [1,1,2];
// let arr2 = [1,2,2];
// let res = [];

// for(let i=0;i<arr1.length;i++){
//     for(let j=0;j<arr2.length;j++){
//         if(arr1[i] === arr2[j]){
//            if(res.indexOf(arr1[i]) === -1){
//                 res.push(arr1[i]);
//            }
//         }
//     }
// }
// console.log(res);


// ------------------------- using includes ----------------------


// let arr1 = [1,1,2];
// let arr2 = [1,2,2];
// let res = [];

// for (let i = 0; i < arr1.length; i++) {
//     if (arr2.includes(arr1[i]) && !res.includes(arr1[i])) {
//         res.push(arr1[i]);
//     }
// }
// console.log(res);


// --------------------- using two pointer approach -------------------


let arr = [1,2,3,4];
let arr2 = [1,2,2];

let res = [];
let i=0;
let j=0;

while(i<arr.length && j<arr2.length){
    if(arr[i]==arr2[i]){
        res.push(arr[i]);
        i++;
        j++;
    }
    else if(arr[i]>arr[j]){
        i++;
    }
    else{
        j++;
    }
}
console.log(res)