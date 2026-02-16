function firstCharString(arr){
    let res = [];

    for(let i=0;i<arr.length;i++){
        res.push(arr[i][0]);
    }
    return res;
}


console.log(firstCharString(["apple", "banana", "cherry"]));
console.log(firstCharString(["hi", "yo"]));
console.log(firstCharString([]));


// ------------------------------ using map ------------------------------

function firstCharString(arr){
    let res = arr.map((value,index) => {
        let char = value;
        return char[0];
    })
    return res;
}


console.log(firstCharString(["apple", "banana", "cherry"]));
console.log(firstCharString(["hi", "yo"]));
console.log(firstCharString([]));