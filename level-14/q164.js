function evenCheck(arr){
    for(let i=0;i<arr.length;i++){
        if(arr[i] %2 != 0){
            return false;
        }
    }
    return true;
}

console.log(evenCheck([2, 4, 6]));
console.log(evenCheck([2, 3, 4]));
