function absoluteValue(arr){
    let res = [];

    for(let i=0;i<arr.length;i++){
        res.push(Math.abs(arr[i]));
    }
    return res;
}

console.log(absoluteValue([-1, 2, -3]));
console.log(absoluteValue([0, -5, 7]));
console.log(absoluteValue([10]));