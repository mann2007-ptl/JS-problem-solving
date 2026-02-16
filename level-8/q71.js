let arr = [1,2,3,4,5];
let result = [];

for(let i=0;i<arr.length;i++){
    if(arr[i] %2 != 0){
        result.push(arr[i]);
    }
}
console.log(result);


// ------------------------- using filter---------------


// let arr = [1,2,3,4,5];
// let res = arr.filter((data) => data %2 != 0);
// console.log(res);


// --------------- or (index , value , array ) -----------------

// let arr = [1,2,3,4,5];

// //  value ==> it returns the value of an array
// //  index ==> it returns the index of an array
// //  array ==> it returns the whole array

// let res = arr.filter((value , index , array) =>{
//     // console.log(value);
//     // console.log(index);
//     // console.log(array);

//     return value %2 != 0
// })

// console.log(res);



// ------------------------------- using "splice" method -------------------------------

// let arr = [1,2,3,4,5];

// for(let i=0;i<arr.length;i++){
//     if(arr[i] %2 == 0){
//         arr.splice(i,1);
//         i=i-1;
//     }
// }

// console.log(arr);
