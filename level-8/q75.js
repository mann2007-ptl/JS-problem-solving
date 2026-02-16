let arr = [1,2,3,4];
if(arr.length > 0){
    var lastElement = arr.pop();
    arr.unshift(lastElement);
}
console.log(arr);



// --------------------------- using for loop ----------------------------

// let arr = [1,2,3,4];

// let res = [arr[arr.length-1]];

// for(let i=0;i<arr.length-1;i++){
//     res.push(arr[i]);
// }
// console.log(res);


// ---------- or -------------

// let arr = [1,2,3,4];

// let temp= arr[arr.length-1];

// for(let i=arr.length-1;i>0;i--){
//     arr[i] = arr[i-1];
// }
// arr[0] = temp;
// console.log(arr);