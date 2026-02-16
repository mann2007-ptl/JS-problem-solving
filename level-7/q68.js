// let arr = [1,2,3,4];
// // let arr = [3,2,1];
// let sorted = true;

// for(let i=0;i<arr.length;i++){
//     if(arr[i] < arr[i-1]){
//         sorted = false;
//         break;
//     }
// }
// console.log(sorted);



// -------------------------- 2nd method ------------------------------

let arr = [1,2,3,4,5];

for(let i=0;i<arr.length;i++){
    if(i==0){
        continue;
    }
    else if(arr[i] >= arr[i-1]){
        continue;
    }
    else{
        console.log("unsorted");
        return;
    }
}
console.log("array is shorted");