function tripleElement(arr){
    let res = [];

    for(let i=0;i<arr.length;i++){
        res.push(arr[i] * 3);
    }
    return res;
}

console.log(tripleElement([1, 2, 3]));
console.log(tripleElement([-1, 0, 4]));