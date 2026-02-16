function countElement(arr , k){
    let count = 0
    for(let i=0;i<arr.length;i++){
        if(arr[i] > k){
          count++;
        }
    }
    return count;
}

console.log(countElement([1, 5, 7, 2] , 4));
console.log(countElement([10, 20, 30] , 25));
console.log(countElement([1, 2, 3] , 5));