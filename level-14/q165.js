function atLeastEven(arr){
    for(let i=0;i<arr.length;i++){
        if(arr[i] %2 == 0){
            return true;
        }
    }
    return false;
}

console.log(atLeastEven([1, 3, 5]));
console.log(atLeastEven([1, 4, 5]));
console.log(atLeastEven([2]));