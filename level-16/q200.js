function removeConsecutiveDuplicate(arr){
    if(arr.length == 0){
        return [];
    }

    let res = [];

    for(let i=0;i<arr.length;i++){
        if(arr[i] != arr[i-1]){
            res.push(arr[i]);
        }
    }
    return res;
}

console.log(removeConsecutiveDuplicate([1, 1, 2, 2, 2, 3, 1, 1]));
console.log(removeConsecutiveDuplicate(["a", "a", "b", "b", "a"]));
console.log(removeConsecutiveDuplicate([5, 5, 5]));
console.log(removeConsecutiveDuplicate([]));