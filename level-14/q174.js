function maxDifference(arr){
    let max = -Infinity;
    let min = +Infinity;

    for(let i=0;i<arr.length;i++){
        if(arr[i] > max){
            max = arr[i];
        }
        if(arr[i] < min){
            min = arr[i]
        }
    }
    return max - min;
}

console.log(maxDifference([1, 5, 3, 9]));
console.log(maxDifference([10, 10, 10]));
console.log(maxDifference([-5, -1, -10]));