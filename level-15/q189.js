function kSmallestNumber(arr , n){
    for(let i=0;i<arr.length;i++){
        for(let j=0;j<arr.length-i-1;j++){
            if(arr[j] > arr[j+1]){
                [arr[j] , arr[j+1]] = [arr[j+1] , arr[j]]
            }
        }
    }
    for(let i=0;i<arr.length;i++){
        if(i == n-1){
            return arr[i];
        }
    }
}

console.log(kSmallestNumber([7, 10, 4, 3, 20, 15] , 3));
console.log(kSmallestNumber([1, 2, 3] , 1));
console.log(kSmallestNumber([5, 5, 5] , 2));