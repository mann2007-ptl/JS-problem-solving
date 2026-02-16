function minIndex(arr) {
    let min = arr[0];
    let index = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] < min) {
            min = arr[i];
            index = i;
        }
    }
    return index;
}

console.log(minIndex([3, 7, 2, 2]));
console.log(minIndex([-5, -2, -10]));
console.log(minIndex([42]));