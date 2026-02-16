let arr = [1,0,1,0,1,1,0];
let count0 = 0;
let count1 = 0;

for(let i=0;i<arr.length;i++){
    if(arr[i] == 0){
        count0++;
    }
    else{
        count1++;
    }
}
console.log("0s count is :- " , count0);
console.log("1s count is :- " , count1);



// ------------------- using for each loop ----------------------------

// let arr = [1,0,1,0,1,1,0];

// let count0 = 0;
// let count1 = 0;

// arr.forEach((value) => {
//     value == 0 ? count0++ : count1++;
// })

// console.log("0s count is :- " , count0);
// console.log("1s count is :- " , count1);
