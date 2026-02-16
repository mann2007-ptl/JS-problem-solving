function mergeTwoSortedArray(arr1 , arr2){
    let res = [];
    let i=0;
    let j=0;

    while(i < arr1.length && j < arr2.length){
        if(arr1[i] < arr2[j]){
            res.push(arr1[i]);
            i++;
        }
        else{
            res.push(arr2[j]);
            j++;
        }
    }

    while(i < arr1.length){
        res.push(arr1[i]);
        i++;
    }
    while(j < arr2.length){
        res.push(arr2[j]);
        j++;
    }
    return res;
}

console.log(mergeTwoSortedArray([1, 3, 5] , [2, 4, 6]));
console.log(mergeTwoSortedArray([1, 2, 2] , [2, 3]));
console.log(mergeTwoSortedArray([] , [1, 2]));
console.log(mergeTwoSortedArray([-3 , -2 , 10] , [-20, -4, 6, 10]));
