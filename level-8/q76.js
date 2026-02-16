// let arr = [1,2,3,4];

// if(arr.length > 0){
//     var firstElement = arr.shift();
//     arr.push(firstElement);
// }
// console.log(arr);


// ---------------------- using for loop ----------------

let arr = [1,2,3,4];

let res = [];

let temp = arr[0];

for(let i=1;i<arr.length;i++){
    res.push(arr[i]);
}

res.push(temp);
console.log(res);

