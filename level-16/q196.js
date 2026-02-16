function  subArrayK(arr , k){
    let maxSum = -Infinity;

    for(let i=0;i<arr.length;i++){
        let currentSum = 0;
        for(let j=i;j<i+k;j++){
           currentSum = currentSum + arr[j];
           
           if(currentSum > maxSum){
            maxSum = currentSum;
           }
        }
    }
    return maxSum;
}

console.log(subArrayK([1, 2, 3, 4, 5] , 2));
console.log(subArrayK([5, -1, 2, 3] , 3));
console.log(subArrayK([4, 4, 4] , 1));
console.log(subArrayK([1, 2, -3, 4] , 4));