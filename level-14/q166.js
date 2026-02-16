function positiveElement(arr){
    for(let i=0;i<arr.length;i++){
        if(arr[i] <= 0){
            return false;
        }
    }
    return true;
}

console.log(positiveElement([1, 2, 3]));
console.log(positiveElement([0, 1, 2]));
console.log(positiveElement([-1, 2, 3]));