function BruteForce(arr , target){
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            if(arr[i] + arr[j] === target){
                return true;
            }
        }
    }
    return false;
}

console.log(BruteForce([1, 2, 3, 4] , 5));
console.log(BruteForce([1, 2, 3] , 10));
console.log(BruteForce([0, -1, 1] , 0));