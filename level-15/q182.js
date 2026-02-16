// function swapElement(arr , i , j){

//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;

//     return arr;
// }

// console.log(swapElement([1, 2, 3, 4] , 1 , 3));
// console.log(swapElement(["a", "b", "c"] , 0 , 2));
// console.log(swapElement([10, 20] , 0 , 0));



// ---------------------------- without using temp variable --------------------------------

function swapElement(arr , i , j){

    [arr[i] , arr[j]] = [arr[j] , arr[i]];
    return arr;
}

console.log(swapElement([1, 2, 3, 4] , 1 , 3));
console.log(swapElement(["a", "b", "c"] , 0 , 2));
console.log(swapElement([10, 20] , 0 , 0));