function countOccurrences(arr, target) {
    let count = 0;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) {
            count++;
        }
    }
    return count;
}

console.log(countOccurrences([1, 2, 2, 2, 3], 2));
console.log(countOccurrences([5, 5, 5, 5], 5));
console.log(countOccurrences([1, 2, 3], 2));


// ------------------------------- using divide and conquer method -----------------------------------

function countOccurrences(arr, target) {
    function findFirstIndex() {
        let leftBound = 0;
        let rightBound = arr.length - 1;
        let left = -1;

        while (leftBound <= rightBound) {
            let mid = Math.floor((leftBound + rightBound) / 2);

            if (arr[mid] === target) {
                left = mid;
                rightBound = mid - 1;
            }
            else if (arr[mid] > target) {
                rightBound = mid - 1;
            }
            else {
               leftBound = mid + 1;
            }
        }
        return left;
    }

    function findLastIndex() {
        let leftBound = 0;
        let rightBound = arr.length - 1;
        let right = -1;

        while (leftBound <= rightBound) {
            let mid = Math.floor((leftBound + rightBound) / 2);

            if (arr[mid] === target) {
                right = mid;
                leftBound = mid + 1;
            }
            else if (arr[mid] > target) {
                rightBound = mid - 1;
            }
            else {
               leftBound = mid + 1;
            }
        }
        return right;
    }

    let firstIndex = findFirstIndex();
    if(firstIndex == -1){
        return 0;
    }
    let lastIndex = findLastIndex();

    return lastIndex - firstIndex + 1;

}


console.log("********************** using Binary Search method **********************")

console.log(countOccurrences([1, 2, 2, 2, 3], 2));
console.log(countOccurrences([5, 5, 5, 5], 5));
console.log(countOccurrences([1, 2, 3], 2));
console.log(countOccurrences([1, 2, 3], 4));
