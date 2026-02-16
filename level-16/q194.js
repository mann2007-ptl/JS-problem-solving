function BruteForce(arr , target){
    for(let i=0;i<arr.length;i++){
        for(let j=i+1;j<arr.length;j++){
            for(let k=j+1;k<arr.length;k++){
                if(arr[i] + arr[j] +arr[k] === target){
                    return true;
                }
            }
        }
    }
    return false;
}

console.log(BruteForce([1, 2, 3, 4, 5] , 9));
console.log(BruteForce([1, 1, 1] , 4));
console.log(BruteForce([0, -1, 2, -3, 1] , 0));
