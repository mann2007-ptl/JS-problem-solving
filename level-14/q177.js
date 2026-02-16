function countStrings(arr){
    let count = 0;

    for(let i=0;i<arr.length;i++){
        if(arr[i].length > 3){
            count++;
        }
    }
    return count;
}

console.log(countStrings(["hi", "hello", "hey", "Java"]));
console.log(countStrings(["one", "two", "six"]));
console.log(countStrings([]));