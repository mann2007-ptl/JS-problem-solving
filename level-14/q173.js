// function moveNegativeFront(arr){
//     let res = [];

//     for(let i=0;i<arr.length;i++){
//         if(arr[i] < 0){
//             res.unshift(arr[i]);
//         }
//         else{
//             res.push(arr[i]);
//         }
//     }
//     return res;
// }

// console.log(moveNegativeFront([1, -2, 3, -4, 0]));
// console.log(moveNegativeFront([-1, -2, -3]));
// console.log(moveNegativeFront([1, 2, 3]));


// ------------------------------------------ or -----------------------------------


// function moveNegativeFront(arr){
//     let i = 0;

//     for(let j=0;j<arr.length;j++){
//         if(arr[j] < 0){
//             [arr[i],arr[j]] = [arr[j],arr[i]];
//             i++
//         }
//     }
//     return arr;
// }

// console.log(moveNegativeFront([1, -2, 3, -4, 0]));
// console.log(moveNegativeFront([-1, -2, -3]));
// console.log(moveNegativeFront([1, 2, 3]));



// ------------------------------------------ or -----------------------------------

function negative(arr){
    let res = [];
    let neg = [];
    let pos = [];
    let j=0;
    for(let i=0; i<arr.length; i++){
        if(arr[i]<0){
           neg.push(arr[i])
        }
        else{
            pos.push(arr[i])
        }
    }
    res = [...neg , ...pos]
    console.log(res);
}
console.log(negative([1, -2, 3, -4, 0]));