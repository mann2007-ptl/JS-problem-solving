function binarySearch(arr , target){

    for(let i=0;i<arr.length;i++){
        if(arr[i] === target){
            return i;
        }
    }
    return -1;
}

console.log(binarySearch([1, 3, 5, 7, 9] , 5));
console.log(binarySearch([2, 4, 6, 8] , 1));
console.log(binarySearch([10] , 10));


// ------------------------------------- using divide and conquer method ------------------------------------

function binarySearch(arr , target){

    let low=0;
    let high = arr.length -1;

    while(low<=high){
        let mid = Math.floor((low + high) / 2);

        if(arr[mid] > target){
            high = mid -1;
        }
        else if(arr[mid] < target){
            low = mid + 1
        }
        else{
            return mid;
        }
    }
    return -1;
}

console.log("********************** using divide and conquer method **********************")

console.log(binarySearch([1, 3, 5, 7, 9] , 5));
console.log(binarySearch([2, 4, 6, 8] , 1));
console.log(binarySearch([10] , 10));
console.log(binarySearch([2, 5, 7, 9, 11, 12, 15, 18, 24, 29, 32] , 18));
