function subArray(arr) {
    let maxSum = arr[0];

    for (let i = 0; i < arr.length; i++) {
        let currentSum = 0;

        for (let j = i; j < arr.length; j++) {
            currentSum = currentSum + arr[j];

            if (currentSum > maxSum) {
                maxSum = currentSum;
            }
        }
    }
    return maxSum;
}

console.log(subArray([1, -2, 3, 4, -1]));
console.log(subArray([-1, -2, -3]));
console.log(subArray([5]));


