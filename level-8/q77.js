// var arr = [1,2,3,4,5];
// var sum = 0;

// for(let i=0;i<arr.length;i++){
//     sum = sum + arr[i];
// }
// var average = sum / arr.length;
// console.log("the average is :- " , average);
// var count = 0;

// for(let j=0;j<arr.length;j++){
//     if(arr[j] > average){
//         count++;
//     }
// }
// console.log("the number greater than average is :- " , count);



// --------------------------- using reduce method -----------------------------

let arr = [1,2,3,4,5];

let average = arr.reduce((first , value) => {
        return first + value;
})
average = average /arr.length;
console.log("the average is :- " , average);

let count = 0;

arr.forEach((value) => {
    // value > average ? count++ : "";
    if(value > average){
        count++;
    }
})
console.log("the number greater than average is :- " , count);
