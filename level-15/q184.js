// function rotateArray(arr , k){

//     for(let i=1;i<=k;i++){
//        let value = arr.shift();
//        arr.push(value);
//     }
//     return arr;
// }

// console.log(rotateArray([1, 2, 3, 4, 5],1));
// console.log(rotateArray([1, 2, 3, 4, 5],2));
// console.log(rotateArray([1, 2, 3],5));


// ------------------------------------------- or ----------------------------------------------

function rotateArray(arr , k){

    let res = [];
    let n = arr.length;

    if(k > n){
       k = k % n;
    }

    for(let i=k;i<arr.length;i++){
        res.push(arr[i]);
    }

    for(let i=0;i<k;i++){
        res.push(arr[i]);
    }

    return res;

}

console.log(rotateArray([1, 2, 3, 4, 5],1));
console.log(rotateArray([1, 2, 3, 4, 5],2));
console.log(rotateArray([1, 2, 3],5));

