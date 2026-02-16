// let arr = [1,2,2,3,3,5,5,4,1,1];
// let result = [];

// for(let i=0;i<arr.length;i++){
//     let isduplicate = false;
//     for(let j=0;j<result.length;j++){
//         if(arr[i] === result[j]){
//             isduplicate = true;
//             break;
//         }
//     }
//     if(isduplicate === false){
//         result.push(arr[i]);
//     }
// }

// console.log(result);



// -------------------------- using set (it is a data structure that stores unique values)--------------------


let arr = [1,2,2,3,3,5,5,4,1,1];

let res = new Set (arr);
// console.log(res);

// // ---------- 2nd method ----------
// console.log([...res]);


// ------------------------------------ using object ----------------------------


// let arr = [1,2,2,3,3,5,5,4,1,1];

// let obj = {};
// let result = [];

// for (let i = 0; i < arr.length; i++) {
//     obj[arr[i]] = arr[i];  
// }

// for (let key in obj) {
//     result.push(obj[key]);  
// }

// console.log(result);   


// ---------------- or ---------------

// let arr = [1,2,2,3,3,5,5,4,1,1];

// let res = [];
// let obj = {};

// for(let i=0;i<arr.length;i++){
//     if(obj[arr[i]]){
//     obj[arr[i]]++;
//     }
//     else{
//         obj[arr[i]] = 1;
//     }
// }
// for(let char in obj){
//     res.push(Number(char));
// }
// console.log(res);
