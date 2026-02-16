function kLargestNumber(arr , n){
    for(let i=0;i<arr.length;i++){
        if(arr[i] > arr[i+1]){
            for(let j=i+1 ; j>=0;j--){
                if(arr[j] < arr[j-1]){
                    [arr[j] , arr[j-1]] = [arr[j-1] , arr[j]];
                }
            }
        }
    }
    for(let i=0;i<arr.length;i++){
        if(i == arr.length- n){
            return arr[i];
        }
    }
}

console.log(kLargestNumber([7, 10, 4, 3, 20, 15] , 2));
console.log(kLargestNumber([1, 2, 3] , 1));
console.log(kLargestNumber([5, 5, 5] , 3));