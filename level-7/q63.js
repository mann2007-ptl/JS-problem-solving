// let arr = ["a" , "b" , "c"];

// let result = [];

// for(let i=arr.length - 1;i>=0;i--){
//     result.push(arr[i]);
// }
// console.log(result);


// ---------------------------------- 2nd method----------------------------

// let arr = [1,2,3,4];
// console.log(arr.reverse());


// ---------------------------------- 3rd method (using two pointer method)----------------------------

let arr = [1,2,3,4,5];
let i = 0;
let j = arr.length-1;

while(i<=j){
    [arr[i] , arr[j]] = [arr[j] , arr[i]];
    i++;
    j--;
}
console.log(arr);
