function elementEvenIndex(arr){
    let res = [];

    for(let i=0;i<arr.length;i++){
        if(i%2 == 0){
            res.push(arr[i]);
        }   
    }
    return res;
}

console.log(elementEvenIndex([10, 20, 30, 40, 50]));
console.log(elementEvenIndex(["a", "b", "c", "d"]));
console.log(elementEvenIndex([1]));