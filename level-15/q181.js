// function sumOdd(arr){
//     let sum = 0;

//     for(let i=0;i<arr.length;i++){
//         if(arr[i] %2 != 0){
//             sum = sum + arr[i];
//         }
//     }
//     return sum;
// }

// console.log(sumOdd([1, 2, 3, 4, 5]));
// console.log(sumOdd([2, 2, 2]));
// console.log(sumOdd([1, 3, 5]));
// console.log(sumOdd([-1, -2, -3]));


// ---------------------------- using reduce -------------------------


function sumOdd(arr){
    let res = arr.reduce((sum , num) => {
        if(num %2 != 0){
            return sum + num;
        }
        else{
           return sum;
        }
    }, 0)
    return res;
}

console.log(sumOdd([1, 2, 3, 4, 5]));
console.log(sumOdd([2, 2, 2]));
console.log(sumOdd([1, 3, 5]));
console.log(sumOdd([-1, -2, -3]));